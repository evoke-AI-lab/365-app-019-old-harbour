import { test, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { classroomTexts } from '../../../../lib/subject'
import { activity } from '../../../../lib/i18n'
import walkthrough from '../../../walkthrough.json'
// @ts-expect-error Source data used by the editable activity
import { sites, geo } from './model.js'
// @ts-expect-error Source data used by the editable activity
import { controls } from './geo.js'

test('the four sheet IDs, local dimensions and attribution travel together', () => {
  const notice = readFileSync(new URL('../../../../notices/week-three/DATA.md', import.meta.url),'utf8')
  expect(notice).toContain('https://data.gov.hk/en/terms-and-conditions')
  for (const [i, {year, key}] of geo.entries()) {
    const data = readFileSync(new URL('../../data/harbour/'+year+'.webp', import.meta.url))
    expect(data.toString('ascii',8,12)).toBe('WEBP')
    expect(data.toString('ascii',12,16)).toBe('VP8 ')
    expect(data.readUInt16LE(26) & 16383).toBe([3328,2506,3328,1960][i])
    expect(data.readUInt16LE(28) & 16383).toBe([3328,2506,3328,1960][i])
    expect(notice).toContain('HIST-'+key+' ('+year+')')
  }
})

test('all named sites, yearly hints, directions and evidence outcomes have two languages', () => {
  const keys = [
    ...sites.flatMap((s: {name:string,read:string,clue:string})=>[s.name,s.read,s.clue]),
    ...geo.map((s: {year:number})=>'yearClue'+s.year),
    ...controls.map((s: {key:string})=>'align'+s.key),
    ...['N','NE','E','SE','S','SW','W','NW'].map(key=>'wind'+key),
    ...['Bracket','Wider','Works','Conflict','Stable','Unclear','Missing'].map(key=>'status'+key),
    ...['Missing','Revisit','Unsure','Trace','Discuss','Excerpt','Back','Custom','Text1','Text2',
      'East','West','Heading','Pair'].map(key=>'review'+key),
  ]
  for (const key of keys) {
    expect(classroomTexts[key]['zh-HK'].trim()).toBeTruthy()
    expect(classroomTexts[key].en.trim()).toBeTruthy()
    expect(classroomTexts[key].en).not.toMatch(/[\u3400-\u9fff]/u)
  }
})

test('tour and teacher prompts follow the three views and supply three actual targets each', () => {
  expect(Object.keys(walkthrough)).toEqual(activity.tasks.map(task=>task.code))
  for (const task of activity.tasks) {
    const steps = walkthrough[task.code as keyof typeof walkthrough]
    expect(steps).toHaveLength(3)
    expect(new Set(steps).size).toBe(3)
    for (const target of steps) expect(target).toMatch(/^#?[a-zA-Z]+(?::\d)?$/)
    for (const line of [task.coach[0],task.doIt,task.explain,...Object.values(task.timing)]) {
      expect(line['zh-HK'].trim()).toBeTruthy()
      expect(line.en.trim()).toBeTruthy()
    }
  }
})
