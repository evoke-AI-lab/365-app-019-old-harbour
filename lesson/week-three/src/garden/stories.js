// Film cues and quiz evidence share the same five beats. Each question
// names its source beat, then the prompt and three possible readings.
// The editor puts the supported reading first. The activity deals a
// reproducible, mixed order for each site and rotates it on a retry.
const pair=line=>line.split('|')
export const stories={}
function tour(key,text){
  const rows=text.trim().split('\n')
  const scenes=rows.slice(0,5).map(pair)
  const quiz=rows.slice(5).map(row=>{
    const [scene,q,e,a,b,c,d,f,g]=pair(row)
    return {scene:Number(scene)-1,prompt:[q,e],options:[[a,b],[c,d],[f,g]]}
  })
  stories[key]={scenes,quiz}
}


tour('clock',`
尖沙咀海旁這座紅磚鐘樓，為甚麼會站在這裏？|Why does a red-brick clock tower stand on the Tsim Sha Tsui waterfront?
看看 1916 年的舊照。你找到一排排路軌嗎？|Look at the 1916 photograph. Can you find the rows of tracks?
沿路軌望過去，長屋就是九廣鐵路的九龍總站。|Follow the tracks to the long building. It was the Kowloon–Canton Railway terminus.
鐘樓早一年，已於 1915 年建成。|The tower was already there in 1915, a year before the photo.
站房在 1978 年拆卸，鐘樓留在原地，見證這段鐵路歷史。|The station building was demolished in 1978. The tower still marks the railway’s past.
2|舊照中甚麼伸向長屋？|What runs towards the long building?|多條路軌|Several railway tracks|一道海堤|A sea wall|一排車道|Road lanes
3|長屋原來是哪種設施？|What was the long building?|鐵路總站|Railway terminus|渡輪碼頭|Ferry pier|電車廠|Tram depot
4|印章上的 1915 年指甚麼？|What does 1915 date on the stamp?|鐘樓建成|Tower completed|拍下舊照|Photograph taken|站房拆卸|Station demolished
4|舊照比鐘樓落成晚多久？|How long after the tower was built was the photo taken?|一年|One year|三年|Three years|六十三年|Sixty-three years
5|1978 年後留在原地的是甚麼？|What remained on the site after 1978?|紅磚鐘樓|Red-brick tower|長形站房|Long station building|總站月台|Terminal platform
`)
tour('ferry',`
來到尖沙咀天星碼頭，數一數小輪的窗戶排成幾層。|At Star Ferry Pier in Tsim Sha Tsui, count the rows of windows on the boat.
上下一共兩排窗，原來有兩層客艙！|Two rows, one above the other. There are two passenger decks.
翻開天星小輪的公司歷史，早期的船隊又是怎樣的？|Open the company’s history. What were the early ferries like?
1890 年，船隊只有四艘小輪，而且全是單層的。|In 1890, the fleet had just four ferries. All were single-deck.
這個年份記錄船隊規模。要知道碼頭何時興建，還得另查資料。|That date tells us about the fleet. We need another record to date the pier.
1|從哪個碼頭觀察小輪？|Where did we look at the ferry?|尖沙咀天星碼頭|Star Ferry Pier, Tsim Sha Tsui|中環皇后碼頭|Queen’s Pier, Central|灣仔碼頭|Wan Chai Ferry Pier
2|哪個細節最能辨認兩層客艙？|Which detail best indicates two decks?|上下兩排窗|Two rows of windows|甲板上的旗杆|A flagpole|船身的兩種顏色|Two hull colours
4|1890 年船隊共有多少艘船？|How many boats made up the fleet in 1890?|四艘|Four|兩艘|Two|八艘|Eight
4|跟舊船相比，片中的小輪多了甚麼？|What did the ferry in the film gain over the early boats?|上層客艙|An upper deck|第二個碼頭|A second pier|下層路軌|Lower tracks
5|哪項仍要查閱建築紀錄？|Which question still needs a building record?|現有碼頭的建成年份|When this pier was built|早期船隊規模|Size of the early fleet|照片中的窗戶排數|Rows of windows in the photo
`)
tour('tram',`
電車收工後去哪裏？跟着彎曲的路軌，到石塘咀找一找。|Where do trams go after work? Follow the curved tracks to Shek Tong Tsui.
這裏是屈地街電車廠，電車可以沿路軌駛入廠房。|This is Whitty Street Depot. Tracks carry the trams into the building.
電車公司 1989 年的大事記，提到霎東街車廠拆卸。|The tramway’s 1989 timeline records the demolition of Sharp Street Depot.
港島東面和西面，各有一座新車廠。|A new depot served each end of Hong Kong Island, east and west.
查看地圖，西面是屈地街，東面則是西灣河。|Check the map. Whitty Street is in the west and Sai Wan Ho in the east.
1|甚麼引導我們找到車廠？|What leads us to the depot?|彎入廠房的路軌|Tracks curving inside|沿海石階|Waterfront steps|架空行人通道|An elevated walkway
2|屈地街建築主要供甚麼駛入？|What enters the Whitty Street building?|市區電車|Street trams|山頂纜車|Peak trams|九廣鐵路列車|Kowloon–Canton trains
3|1989 年紀錄提到哪座車廠拆卸？|Which depot was demolished in the 1989 account?|霎東街|Sharp Street|屈地街|Whitty Street|西灣河|Sai Wan Ho
4|兩座新車廠怎樣分布？|How were the new depots distributed?|港島東西各一座|East and west of Hong Kong Island|九龍南北各一座|North and south of Kowloon|維港兩岸各一座|One on each shore of the harbour
5|要研究港島西部的車廠，應找哪個地名？|Which place identifies the western depot?|屈地街|Whitty Street|西灣河|Sai Wan Ho|霎東街|Sharp Street
`)
tour('blue',`
灣仔石水渠街有一座唐樓，遠處也認得它的藍色外牆。|A blue tenement on Stone Nullah Lane in Wan Chai stands out from afar.
看看騎樓。想像一下，居民以前怎樣從樓上跟街坊打招呼。|Look at the balconies. Imagine residents greeting neighbours in the street.
建築群有三座唐樓，在 1920 至 1950 年代陸續建成。|The cluster has three tenements, built between the 1920s and 1950s.
活化計劃既要保留建築，也希望原有居民能留下來。|The project aimed to keep both the buildings and their residents.
照片能顯示藍色外牆。原有居民能否繼續居住，要查閱活化紀錄。|A photo shows the blue walls. The project record tells us whether residents could stay.
1|前往藍屋，應找哪條街？|Which street leads to the Blue House?|石水渠街|Stone Nullah Lane|荔枝角道|Lai Chi Kok Road|荷李活道|Hollywood Road
2|哪部分讓居民從樓上望向街道？|Where could residents look down into the street?|臨街騎樓|Street balconies|封閉樓梯|Enclosed stairwell|後方天井|Rear courtyard
3|建築群的三座唐樓何時建成？|When were the three tenements built?|1920 至 1950 年代|1920s to 1950s|同在 1920 年|All in 1920|同在 1950 年|All in 1950
4|甚麼最能體現「留人」？|What would best show that people were included?|原有住戶繼續在此生活|Original tenants could stay|騎樓恢復原色|Balconies repainted|遊客可以入內參觀|Visitors could enter
5|要核實住戶安排，哪項最有用？|Which source best checks the housing arrangements?|活化紀錄|Project records|外牆相片|Facade photo|唐樓高度圖|Height diagram
`)
tour('manmo',`
經過上環荷李活道，你以為文武廟只有一座建築嗎？|Walking along Hollywood Road, would you expect just one building at Man Mo Temple?
據估計，一群華商在 1847 至 1862 年間興建了這三座建築。|Chinese merchants are thought to have built these three buildings between 1847 and 1862.
除了文武廟，還有列聖宮和公所。|Man Mo Temple shares this site with Lit Shing Kung and Kung Sor.
居民可以在公所一起商議區內事務。|Residents could gather at Kung Sor to discuss neighbourhood affairs.
單看廟門，未必知道公所的用途。古蹟紀錄提供了答案。|The temple gate alone does not tell us what Kung Sor was for. Heritage records do.
1|從哪條街可以看見文武廟？|Which street runs past the temple?|荷李活道|Hollywood Road|天文台道|Observatory Road|窩打老道|Waterloo Road
2|據估計，誰在 1847 至 1862 年間興建這組建築？|Who is thought to have built this group between 1847 and 1862?|華商|Chinese merchants|鐵路工程師|Railway engineers|水警|Marine police
3|文武廟和公所以外，還有哪一座？|Which building stands alongside Man Mo Temple and Kung Sor?|列聖宮|Lit Shing Kung|蓮花宮|Lin Fa Temple|聚星樓|Tsui Sing Lau
4|街坊以前可到哪裏商議區內事務？|Where could neighbours discuss local affairs?|公所|Kung Sor|列聖宮|Lit Shing Kung|廟門屋頂|Entrance roof
5|單看廟門，最難得知哪一項？|What is hardest to tell from the gate alone?|街坊曾在公所議事|Neighbours met at Kung Sor|門上有牌匾|A plaque hangs above the entrance|門邊有紅色裝飾|There are red details by the door
`)
tour('peak',`
山頂的大碗？你看見的是山頂道的凌霄閣。|A giant bowl on The Peak? This is the Peak Tower on Peak Road.
從正面看，上闊下窄。轉到側面，找到陡斜的路軌了嗎？|Wide above, narrow below. Turn to the side and look for the steep tracks.
乘山頂纜車上山，來到總站便抵達這座建築。|Take the Peak Tram uphill. Its upper terminus is in the building.
2011 年的規劃資料，還記錄了這裏的商場用途。|A 2011 planning record also identifies a shopping centre.
只看外形，未必猜到乘車和購物可以在同一座大樓進行。|The silhouette alone cannot tell you that a ride and a shopping trip can end in the same building.
1|山頂道上的建築像哪種器皿？|What does this building on Peak Road resemble?|大碗|A bowl|直筒杯|A tumbler|高身水瓶|A tall bottle
2|側面的陡斜路軌屬於甚麼？|What uses the steep tracks at the side?|山頂纜車|Peak Tram|市區電車|Street tram|九龍鐵路列車|Kowloon train
3|乘纜車上山，凌霄閣位於路線哪裏？|Where is the Peak Tower on the uphill route?|山頂總站|Upper terminus|中途交會點|Passing point|山下總站|Lower terminus
4|2011 年的資料還確認甚麼用途？|What other use does the 2011 record confirm?|商場|Shopping centre|住宅|Housing|車廠|Maintenance depot
5|哪項最能證明這座樓有兩種用途？|Which evidence best shows its two functions?|纜車總站及商場紀錄|Terminal and shopping records|一張屋頂照片|A roof photo|一張山頂等高線圖|A contour map of The Peak
`)

tour('terminus',`
1916 年來到九龍火車總站，乘客一下車便在尖沙咀海旁。|In 1916, passengers stepped off at Kowloon Terminus on the Tsim Sha Tsui waterfront.
舊照中的路軌伸向長長的站房，旁邊還有鐘樓。|In the old photo, the tracks lead to a long station building beside the clock tower.
1975 年，火車總站遷往紅磡。|In 1975, the railway terminus moved to Hung Hom.
再過三年，到 1978 年，尖沙咀的舊站房才拆卸。|The old station building in Tsim Sha Tsui was demolished three years later, in 1978.
照片拍到站房，未必代表當天還有列車開行。|Seeing the building in a photograph does not prove trains still ran that day.
1|1916 年在九龍總站下車，會身處哪裏？|Where did passengers step off in 1916?|尖沙咀海旁|Tsim Sha Tsui waterfront|紅磡灣|Hung Hom Bay|西九龍|West Kowloon
2|哪項把長屋和列車連在一起？|What connects the long building to trains?|通往站房的路軌|Tracks leading to the station|海旁的小船|Boats by the sea|鐘樓的時鐘|The tower clock
3|1975 年總站遷往何處？|Where did the terminus move in 1975?|紅磡|Hung Hom|大埔墟|Tai Po Market|九龍城|Kowloon City
4|1976 年最可能看到哪個情況？|What would you expect to see in 1976?|舊站房仍在，總站已搬走|Old building standing, terminus moved|舊站房已拆，尚未搬站|Building demolished before the move|舊站房拆卸多年|Old building gone for years
5|要證明某天有班次開出，還應查甚麼？|What could confirm a departure that day?|當日行車紀錄|That day’s train log|車站外牆相片|A photo of the facade|拆卸工程圖則|Demolition drawings
`)
tour('airport',`
九龍城旁，樓宇與海之間，昔日有一條長長的跑道。|A long runway once stretched between the buildings of Kowloon City and the sea.
飛往啟德，為何要看格仔山？找找照片右上角的紅白格子。|Why look at Checkerboard Hill on the way to Kai Tak? Find the red and white checks at top right.
照片中的格子已翻新。昔日飛機降落 13 跑道前，機師要在格仔山附近轉彎。|The checks have been repainted. Pilots turned near this hill before landing on Runway 13.
這張客運大樓全景照攝於 1998 年 6 月。|This panorama of the passenger terminal was taken in June 1998.
政府檔案記錄機場在 7 月 6 日才停用。同一年，也要比較月份！|Government records date closure to 6 July. Even within one year, compare the months.
1|片中昔日的跑道鄰近哪一區？|Which area was close to the old runway?|九龍城|Kowloon City|東涌|Tung Chung|灣仔|Wan Chai
2|格仔山照片右上角有甚麼圖案？|Which pattern is at the top right of the Checkerboard Hill photo?|紅白格子|Red and white checks|黑白圓點|Black and white spots|黃黑條紋|Yellow and black stripes
3|昔日準備降落 13 跑道，機師到格仔山附近要做甚麼？|Approaching Runway 13, what did pilots do near the hill?|轉彎對準跑道|Turn towards the runway|停下讓乘客登機|Stop to board passengers|折返客運大樓|Return to the terminal
4|客運大樓全景照攝於哪個月？|When was the terminal panorama taken?|1998 年 6 月|June 1998|1998 年 7 月|July 1998|1991 年 9 月|September 1991
5|1998 年的全景照與停用日期，哪項在先？|Which came first in 1998?|先拍照，後停用|Photo before closure|先停用，後拍照|Closure before photo|兩者都在 7 月 6 日|Both on 6 July
`)
tour('taipo',`
大埔墟一座小屋有中式屋頂。只看入口，像祠堂還是車站？|A building in Tai Po Market has a Chinese-style roof. Could this be a hall or a station?
繞到另一邊，路軌讓答案逐漸清楚。|Move round to the other side. Tracks give the first strong clue.
古蹟紀錄確認，舊大埔墟火車站在 1913 年落成。|Heritage records confirm that the old Tai Po Market Railway Station was completed in 1913.
後來，舊站成為香港鐵路博物館。|The old station later became the Hong Kong Railway Museum.
屋頂提示建築風格。查證原來用途，還要配合路軌和紀錄。|The roof suggests a style. Tracks and records help establish the original use.
1|入口哪個部分帶有中式建築特色？|What gives the entrance its Chinese character?|屋頂裝飾|Roof decoration|玻璃幕牆|Glass curtain wall|圓頂鐘樓|Domed clock tower
2|另一角度的哪項線索較能辨別用途？|Which clue from another angle helps identify the use?|門前的路軌|Railway tracks|屋頂的瓦片|Roof tiles|樹下的陰影|Shade under the trees
3|1913 年建成的原來是甚麼？|What was completed in 1913?|火車站|Railway station|博物館|Museum|宗祠|Ancestral hall
4|現在要在哪個博物館找這座舊站？|Where can you find the station today?|香港鐵路博物館|Hong Kong Railway Museum|茶具文物館|Museum of Tea Ware|香港太空館|Hong Kong Space Museum
5|哪一組證據較能核實原來的用途？|Which pair best establishes its earliest use?|路軌與車站紀錄|Tracks and station records|屋頂和牆身顏色|Roof and wall colour|門廊高度與樹齡|Porch height and tree age
`)
tour('coliseum',`
紅磡海旁的香港體育館，為甚麼像倒過來的金字塔？|Why does the Hong Kong Coliseum on the Hung Hom waterfront resemble an inverted pyramid?
側面看，上闊下窄。紅館是從屋頂向下建造的。|The top is wider than the base. Construction proceeded from the roof down.
場內不需要一排排柱子，觀眾可以看得更清楚。|The arena needs no rows of support columns blocking the audience’s view.
這座場館在 1983 年開幕。|The venue opened in 1983.
數十年前，這裏是陸地還是海？固定同一圖釘，比較紅磡灣的舊地圖。|Was this land or sea decades earlier? Hold a pin still and compare the old maps of Hung Hom Bay.
1|紅館輪廓最接近甚麼形狀？|Which shape best matches the Coliseum?|倒金字塔|Inverted pyramid|半球體|Hemisphere|直立圓柱|Upright cylinder
2|建造次序有甚麼特別？|What was unusual about construction?|由屋頂向下|From the roof down|由觀眾席向外|Out from the seating|先起中央柱列|Central columns first
3|場內無柱對觀眾有甚麼幫助？|Why is a column-free arena useful?|減少視線阻擋|Fewer blocked views|擴闊館外道路|Wider outside roads|加高附近海堤|Higher sea walls
4|1983 年記錄了哪件事？|Which event happened in 1983?|體育館開幕|Coliseum opened|海灣開始填海|Reclamation began|舊總站遷往紅磡|Railway terminus moved
5|要研究用地的前身，應怎樣比較舊圖？|How would you investigate what was here before?|固定同一位置再換年份|Hold one pin across years|把圖釘移到各年岸邊|Move the pin to each shore|只看場館落成照片|Use only a completion photo
`)
tour('pier',`
中環的舊照中，愛丁堡廣場前曾有一座皇后碼頭。|Old pictures of Central show Queen’s Pier in front of Edinburgh Place.
2006 年的照片可見平頂上蓋和一排支柱。|The 2006 view shows a flat canopy over rows of columns.
一年後，為配合中環填海，碼頭拆卸了。|The pier was dismantled a year later for reclamation in Central.
當中可以保留的構件拆下後，移往別處存放。|Parts that could be preserved were removed and stored elsewhere.
地圖標示的是舊址。要尋找構件，還得查閱存放紀錄。|The map marks the old site. Finding the components requires a storage record.
1|皇后碼頭原來在哪個廣場前？|Which square did Queen’s Pier face?|中環愛丁堡廣場|Edinburgh Place, Central|皇后像廣場|Statue Square|金紫荊廣場|Golden Bauhinia Square
2|2006 年的海旁照片顯示哪個特徵？|Which detail appears in the 2006 waterfront view?|平頂與柱列|Flat canopy and columns|重簷與瓦頂|Double eaves and tiles|鋼架與圓頂|Steel frame and dome
3|為甚麼 2007 年要拆卸碼頭？|Why was the pier dismantled in 2007?|配合中環填海|Reclamation in Central|擴建機場跑道|Airport runway extension|改成鐵路總站|A railway terminus conversion
4|可保留的構件後來怎樣處理？|What happened to components worth preserving?|搬往其他地方存放|Stored elsewhere|全部沉入海中|All sunk at sea|全部留在原位|All kept in place
5|今天的地圖圓點表示甚麼？|What does the map dot identify?|昔日碼頭的位置|The former pier site|構件現存放處|Current storage site|新碼頭候船室|New waiting hall
`)
tour('signal',`
來到尖沙咀訊號山，看看大包米訊號塔頂的球。|At Signal Hill in Tsim Sha Tsui, look for the ball above the tower.
假如你是船員，在海上聽不到鐘聲，可以怎樣對錶？|How could you set your watch from a ship too far away to hear a bell?
1908 年恢復報時後，塔頂的時間球每天下午一時落下。|When time service resumed in 1908, the time ball dropped daily at 1 pm.
1920 年起，改為每天落球兩次。|From 1920, the ball was dropped twice a day.
照片可以顯示球的位置。每天落球多少次，還得查閱當年的時間表。|A photo can show the ball’s position. You need a period schedule to check how often it fell.
1|要尋找時間球，應望向哪裏？|Where should you look for the time ball?|訊號山塔頂|Top of Signal Hill Tower|天星碼頭下層|Lower deck of Star Ferry Pier|紅館入口|Coliseum entrance
2|船員看見訊號後可以做甚麼？|How could sailors use the signal?|校準手錶|Set their watches|測量水深|Measure water depth|計算潮水鹽度|Calculate salinity
3|1908 年恢復報時後，時間球何時落下？|When did the ball drop after service resumed in 1908?|下午一時|1 pm|上午九時|9 am|中午十二時|Noon
4|1920 年起的改動是甚麼？|What changed from 1920?|每天落球兩次|Two drops each day|每兩天落球一次|One drop every two days|改用鐘聲報時|A bell replaced the ball
5|要核對每天報時次數，應選甚麼？|What would confirm the daily frequency?|當年的時間表|A schedule from that period|一張塔頂照片|One photo of the tower|塔的高度紀錄|The height of the tower
`)

tour('lui',`
旺角荔枝角道街角，有一座彷彿懂得轉彎的唐樓。|On a corner of Lai Chi Kok Road in Mong Kok, a tenement seems to turn with the street.
雷生春的騎樓沿着弧線伸展，樓上有多層露台。|Lui Seng Chun follows the curved corner, with several tiers of balconies.
1931 年，雷家建成這座四層唐樓。|The Lui family completed this four-storey tenement in 1931.
地下開設中藥店，樓上是家人的住所。|A Chinese medicine shop occupied the ground floor. The family lived upstairs.
照片可見街角弧線。各層的用途，則要查閱雷家的紀錄。|A photo shows the bend. The family history tells us how the floors were used.
1|雷生春的選址有何特點？|Where was Lui Seng Chun built?|兩條街道的轉角|A street corner|山頂的斜坡|A hilltop slope|海旁的碼頭|A waterfront pier
2|哪個細節呼應街道的走向？|What follows the bend in the street?|彎曲的騎樓|Curved balconies|三角形屋頂|Triangular roof|直立鐘樓|Upright clock tower
3|雷家在 1931 年建成多少層的唐樓？|How many storeys did the family complete in 1931?|四層|Four|三層|Three|六層|Six
4|以前來購買中藥，應到哪裏？|Where would customers buy Chinese medicine?|地下店舖|Ground-floor shop|頂層住所|Top-floor residence|天台露台|Roof terrace
5|哪種資料較能核實誰住在樓上？|What could establish who lived upstairs?|雷家居住紀錄|Lui family records|騎樓照片|Balcony photo|街道平面圖|Street plan
`)
tour('market',`
上環西港城四角的磚紋一深一淺，像穿上了條紋衣服。|At Western Market, alternating light and dark bricks give the corners a striped pattern.
上環街市昔日分南座和北座。照片中是哪一座？|Sheung Wan Market once had a South Block and a North Block. Which one do we see?
1906 年建成的北座，四角有這種條紋角塔。|The North Block, completed in 1906, has these striped corner towers.
南座於 1980 年拆卸，北座則保留下來。|The South Block was demolished in 1980. The North Block survived.
1991 年，舊街市改為傳統行業和工藝中心。|In 1991, the old market became a centre for traditional trades and crafts.
1|西港城四角的磚塊怎樣排列？|How are the corner bricks arranged?|深淺相間|Alternating dark and light|只有一種顏色|A single colour|由深色漸變至淺色|A continuous fading shade
2|昔日上環街市分為哪兩座？|How was the original market divided?|南座和北座|South and North|高座和低座|High and Low|東座和西座|East and West
3|1906 年建成的是哪一座？|Which block was completed in 1906?|北座|North Block|南座|South Block|兩座同時落成|Both at once
4|1980 年街市有何改變？|What changed in 1980?|南座拆卸，北座保留|South gone, North retained|北座拆卸，南座保留|North gone, South retained|兩座一同改建|Both rebuilt
5|1991 年的新用途跟哪一項有關？|Which activity fits the 1991 conversion?|傳統工藝|Traditional crafts|火車維修|Train maintenance|天氣觀測|Weather observations
`)
tour('post',`
灣仔皇后大道東這座小屋，以前可以進去寄信。|People once posted letters inside this small building on Queen’s Road East in Wan Chai.
留意舊郵政局的窗戶和斜屋頂。|Notice the windows and sloping roof of the old post office.
小屋在 1912 至 1913 年間興建，何時才可以寄信？|The building went up in 1912–13. When could people first send letters here?
郵政服務到 1915 年才正式開始。|Postal services officially began in 1915.
1993 年，這裏改作環境資源中心。興建、開幕和改用各有日期。|In 1993 it became an Environmental Resource Centre. Construction, opening and conversion have different dates.
1|這座郵政局位於哪條道路？|Which road is the former post office on?|皇后大道東|Queen’s Road East|皇后大道中|Queen’s Road Central|荷李活道|Hollywood Road
2|從側面看，這座建築的屋頂有甚麼特徵？|What shape is the roof in the side view?|斜屋頂|Sloping roof|蛋形圓頂|Egg-shaped dome|開合天幕|Retractable canopy
3|1912 至 1913 年間進行甚麼工作？|What happened during 1912–13?|興建小屋|Building work|開辦郵政服務|Launch of postal services|改建環境資源中心|Environmental conversion
4|哪一年已經可以在這裏寄信？|Which year marks the opening for postal service?|1915 年|1915|1912 年|1912|1913 年|1913
5|1993 年後，哪個標籤更適合這裏？|Which label fits the 1993 change?|環境資源中心|Environmental Resource Centre|海事辦事處|Maritime office|地區街市|District market
`)
tour('steps',`
沿中環都爹利街石階向上走，數數有多少盞煤氣路燈。|Walk up Duddell Street in Central. How many gas lamps mark the steps?
下端一對，上端一對，合共四盞。|One pair below and another above. That makes four.
腳下的花崗石階約於 1883 年建成。|The granite steps underfoot date to around 1883.
煤氣燈約在二十世紀初才裝設。|The gas lamps were installed around the early twentieth century.
兩者今天看來像一套，原來石階早了許多年出現。|They look like a set today, but the steps came many years earlier.
1|都爹利街的路燈使用甚麼燃料？|Which fuel gave these lamps their name?|煤氣|Gas|火水|Kerosene|蠟燭|Wax
2|石階上、下端各有多少盞燈？|How many lamps stand at each end?|各兩盞|Two at each end|各四盞|Four at each end|上三盞，下一盞|Three above and one below
3|約 1883 年建成的部分是甚麼？|Which part dates to around 1883?|花崗石階|Granite steps|煤氣燈罩|Gas lamp shades|四支燈柱|Four lamp posts
4|煤氣燈大約在哪個時期裝設？|Roughly when were the lamps installed?|二十世紀初|Early twentieth century|十九世紀初|Early nineteenth century|二十世紀末|Late twentieth century
5|怎樣為石階和路燈排序？|How would you put the two features in order?|先有石階，後裝燈|Steps before lamps|先裝燈，後有石階|Lamps before steps|約 1883 年一同建成|Both around 1883
`)
tour('village',`
荃灣的三棟屋村因何得名？只數今天的屋，可能會數得太多。|Why is this Tsuen Wan village called Sam Tung Uk? Counting today’s houses might give too large a number.
1786 年，陳氏家族建村，起初有三排村屋。|The Chan family founded the village in 1786 with three rows of houses.
家族人口增加，兩旁和後方都加建了房屋。|As the family grew, houses were added at the sides and rear.
村名像一幅舊照，保留了最初布局的線索。|The name preserves a clue to the first layout, much like an old photograph.
1987 年，修復後的三棟屋成為博物館，讓人尋找昔日的生活痕跡。|Restored as a museum in 1987, Sam Tung Uk now helps visitors trace daily life in the past.
2|1786 年建村的是哪個家族？|Who founded the village in 1786?|陳氏|Chan family|鄧氏|Tang family|雷氏|Lui family
2|村名中的「三」跟甚麼有關？|What does the number three refer to?|三排村屋|Three rows of houses|三層高樓|Three storeys|三個家族|Three families
3|新增的房屋主要建在哪裏？|Where were extra houses added?|兩旁和後方|Sides and rear|正門前的廣場|Front square|原有屋頂上|On existing roofs
4|為甚麼只數現存房屋會有偏差？|Why might counting present houses mislead us?|後來曾經擴建|Later extensions|最初沒有住宅|No houses at first|村名每年改動|Annual name changes
5|1987 年修復後，村落成為甚麼？|What did the restored village become in 1987?|博物館|Museum|郵政局|Post office|學校|School
`)
tour('lodge',`
山頂柯士甸山道有一座轉角圓潤的小屋，屋頂下有三個小三角形。|On Mount Austin Road, look for rounded corners and three little triangles below a roof.
這些三角形楣飾，是辨認守衛室的線索。|These triangular pediments help identify the gate lodge.
舊總督山頂別墅原有兩座守衛室。|The former Governor’s Mountain Lodge had two gate lodges.
1946 年別墅拆卸後，只留下這一座守衛室。|When the residence was demolished in 1946, only this gate lodge survived.
想知道整座別墅的原貌，還須查閱舊照和圖則。|To reconstruct the residence itself, look for old photographs and plans.
1|小屋的轉角有甚麼特點？|What makes the corners distinctive?|圓潤轉角|Rounded corners|鋸齒形牆身|Saw-toothed walls|尖角玻璃幕牆|Sharp glass corners
2|辨認守衛室，應找哪種裝飾？|What decoration identifies this gate lodge?|三個三角楣飾|Three triangular pediments|四盞煤氣燈|Four gas lamps|兩排圓窗|Two rows of round windows
3|別墅原有多少座守衛室？|How many gate lodges were there originally?|兩座|Two|一座|One|三座|Three
4|1946 年後留在原址的是哪一部分？|Which part survived after 1946?|一座守衛室|One gate lodge|總督別墅主樓|The main residence|兩座守衛室|Both gate lodges
5|要重建別墅的完整輪廓，還需要甚麼？|What else would reconstruct the residence?|舊照和圖則|Historical photographs and plans|守衛室的新照片|A recent lodge photo|街道名稱|The street name
`)

tour('lotus',`
來到大坑蓮花宮，會發現前殿和後殿的形狀很不同。|At Lin Fa Temple in Tai Hang, the front and rear halls have quite different shapes.
從前面看，屋簷上下兩重，這種設計稱為重簷。|Two tiers of eaves overlap at the front. These are double eaves.
從上面看，前殿多次轉折，像半個八角形。|From above, the front hall turns through several angles, like half an octagon.
後殿邊線平直，呈長方形。|The rear hall has straight sides and a rectangular plan.
古蹟紀錄說約於 1863 年建成。「約」字提示這仍是估計年份。|The heritage record says around 1863. The word “around” marks an estimate.
1|要比較蓮花宮哪兩部分的平面？|Which two parts of Lin Fa Temple are we comparing?|前殿和後殿|Front and rear halls|正門和側門|Main and side doors|上層和地下|Upper and ground floors
2|「重簷」形容哪項特徵？|What does “double eaves” describe?|屋簷分上下兩重|Two tiers of eaves|有兩道大門|Two gates|兩座殿並排|Two halls side by side
3|從高處望，前殿最像哪個形狀？|How does the front hall look from above?|半個八角形|Half an octagon|完整的圓形|A circle|一個長方形|A rectangle
4|哪一部分有長方形平面？|Which part has a rectangular plan?|後殿|Rear hall|前殿|Front hall|前殿半邊|Half the front hall
5|哪句最忠於建造年份的紀錄？|Which wording respects the dating evidence?|約於 1863 年建成|Built around 1863|1863 年元旦建成|Built on 1 January 1863|確定在 1863 年後建成|Definitely built after 1863
`)
tour('tin',`
銅鑼灣天后廟有一口古鐘。如果它能說話，會說自己有多老呢？|An old bell hangs at Tin Hau Temple in Causeway Bay. How might it tell us its age?
鐘上刻有乾隆十二年，換算為公元 1747 年。|The bell is inscribed with the twelfth year of the Qianlong reign, or 1747.
這是否足以證明廟宇也在那一年建成？|Does that prove the temple was built in the same year?
年份刻在鐘上，首先告訴我們的是鐘的年代。|A date on a bell is direct evidence about the bell itself.
建廟年份仍未確定。還要尋找有關建廟的碑文或紀錄。|The date of the temple is uncertain. A building inscription or record could help.
1|哪一件廟內器物提供年份線索？|Which object carries the date?|古鐘|An old bell|香爐|An incense burner|門環|A door knocker
2|乾隆十二年相當於哪一年？|What year corresponds to Qianlong 12?|1747 年|1747|1847 年|1847|1947 年|1947
4|1747 年最直接說明甚麼？|What does 1747 date most directly?|古鐘的年代|The age of the bell|整座廟宇落成|Completion of the whole temple|最近一次維修|The latest repairs
5|要查證建廟年份，下一步應找甚麼？|What should we look for to date the building?|記錄建廟的碑文|An inscription about construction|門前的現代照片|A modern doorway photo|鐘的重量|The weight of the bell
5|若只找到古鐘，展品說明應怎樣寫？|If the bell is our only dated object, what can we say?|建廟年份尚待查證|Temple date uncertain|建廟年份就是鐘上年份|The dates must match|建廟比造鐘晚一百年|Temple built a century later
`)
tour('pagoda',`
在元朗屏山抬頭看看聚星樓，能數出多少層？|Look up at Tsui Sing Lau in Ping Shan, Yuen Long. How many storeys can you count?
一、二、三。今天塔身只剩下三層。|One, two, three. Three storeys survive today.
鄧氏族人世代相傳，聚星樓以前有七層。|The Tang family passes down a story that the pagoda once had seven storeys.
2001 年，聚星樓列為法定古蹟。|In 2001 the pagoda was declared a monument.
導賞時分清楚，三層是今日所見，七層則是族人的傳說。|Explain the difference. Three storeys are visible. Seven belong to a family tradition.
1|聚星樓位於元朗哪裏？|Which part of Yuen Long is home to this pagoda?|屏山|Ping Shan|流浮山|Lau Fau Shan|錦田|Kam Tin
2|按今天的實景，可以數出多少層？|How many storeys are visible today?|三層|Three|四層|Four|七層|Seven
3|七層的說法從何而來？|Where does the seven-storey account come from?|鄧氏族人口述|Tang family tradition|今天的量度|Present measurements|模型製作紀錄|Making the miniature
4|2001 年發生甚麼事？|What happened in 2001?|列為法定古蹟|Declared a monument|建成七層高塔|A seven-storey tower was built|拆去四層塔身|Four storeys were removed
5|哪句最適合放在今天的相片下？|Which caption best fits a recent photo?|現存三層，相傳原有七層|Three survive, once seven by tradition|現存七層，初建三層|Seven survive, originally three|照片證明從來只有三層|The photograph proves there were only ever three
`)
tour('mosque',`
沿半山些利街，尋找有圓頂小塔的清真寺。|Follow Shelley Street in Mid-Levels and look for a mosque with a small domed tower.
這裏是回教清真禮拜總堂。早在 1849 年，已有信眾在這裏禮拜。|This is Jamia Mosque. People were worshipping on this site by 1849.
後來信眾增加，原來的建築拆卸了，需要重建。|As the congregation grew, the earlier structure was demolished to make way for a new one.
1915 至 1916 年間，清真寺在原來的位置重建。|A new mosque was built on the same site in 1915–16.
地圖上的一個點，背後有前後兩座建築的故事。|A single map dot can represent two successive buildings.
1|走在些利街上，應找甚麼特徵？|What should you look for on Shelley Street?|有圓頂的小塔|A small domed tower|紅白格子|Red and white checks|雙層露天客艙|Two open decks
2|1849 年的紀錄說明甚麼？|What does the 1849 account establish?|這裏已有禮拜活動|The site was used for worship|現存建築剛修復|The present building was restored|禮拜地點遷往別區|Worship moved elsewhere
3|為何需要重建？|Why was a new building needed?|信眾增加|The congregation grew|新設火車總站|A railway terminus opened|廣場需要擴闊|A square needed widening
4|1915 至 1916 年間採用哪種做法？|What happened in 1915–16?|在原址重建|Rebuilding on the same site|搬到另一條街|A move to another street|只把圓頂髹漆|Only the dome was painted
5|比較兩個時期，甚麼一直延續？|What remained consistent across both periods?|禮拜地點|Location of worship|同一批建築物料|All the same materials|信眾人數|Number of worshippers
`)
tour('john',`
中環花園道上，能否找到聖約翰座堂的鐘樓？|Can you spot the clock tower of St John’s Cathedral on Garden Road in Central?
在地面難以看清座堂的形狀，不如從高處俯視屋頂。|It is hard to see the whole shape at street level. Try looking down at the roof instead.
從高處望，兩翼伸向兩旁，平面像十字。|Viewed from above, two wings extend sideways to form a cross.
座堂於 1849 年建成，1873 年擴建後，才形成十字形。|The cathedral was completed in 1849. An extension in 1873 gave it the cross shape.
要繪畫最初的平面圖，還須找出擴建前的資料。|To draw the original plan, find evidence from before the extension.
1|在花園道可先找哪項地標細節？|What detail can you look for on Garden Road?|座堂鐘樓|Cathedral clock tower|燈塔燈室|Lighthouse lantern|車站月台|Railway platform
2|要觀察平面，哪個視角較好？|Which view best reveals the plan?|俯視屋頂|Looking down at the roof|近看鐘面|A clock close-up|從門口平望|Looking straight through a door
3|兩翼向外伸展，形成甚麼輪廓？|What shape do the two wings form?|十字形|A cross|半個八角形|Half an octagon|圓形|A circle
4|哪年擴建後才出現十字形？|Which extension produced the cross shape?|1873 年|1873|1849 年|1849|1915 年|1915
5|要還原 1849 年的布局，應優先找甚麼？|Which evidence would best reconstruct the 1849 plan?|1873 年前的圖則|Plans from before 1873|今天的航拍照片|An aerial photo today|剛製作的簡化模型|A new simplified model
`)
tour('tang',`
在元朗屏山，鄧氏宗祠的屋頂從前到後，一個接一個。|The rooflines of the Tang Ancestral Hall in Ping Shan stretch deep into the site.
三座廳堂之間有兩個天井，稱為三進兩院。|Three halls with two courtyards between them form the traditional layout.
宗祠內供奉祖先神位，族人會來祭祖。|Ancestral tablets mark a place where family members honour their ancestors.
族人開會和慶祝節日，也可以在這裏相聚。|People also gathered here for clan meetings and festivals.
2001 年，宗祠列為法定古蹟。這個年份記錄的是古蹟身分。|It was declared a monument in 2001. The date refers to that recognition.
1|從哪個角度較容易看出宗祠的進深？|Which view helps show the depth of the hall?|沿側面看前後屋頂|A side view of successive roofs|只看入口門環|A close-up of the door rings|正面只拍牌匾|A front view of the plaque alone
2|「三進兩院」有多少個天井？|How many courtyards sit between the three halls?|兩個|Two|三個|Three|五個|Five
3|祖先神位提示甚麼用途？|Which activity do the tablets suggest?|祭祖|Honouring ancestors|觀測星空|Observing stars|處理郵件|Sorting mail
4|宗祠除了禮儀用途，也可怎樣使用？|Besides rituals, how was this hall used?|族人開會和慶節|Clan meetings and celebrations|列車調度|Dispatching trains|為船隻報時|Time signals for ships
5|怎樣解讀印章上的 2001 年？|What does 2001 mean on the stamp?|列為法定古蹟|Monument declaration|開始建造宗祠|Construction began|首次舉行祭祖|First ancestral ceremony
`)

tour('cape',`
夜航時，遠處的燈光幫助船員辨認香港島東南岸。|At night a distant light helps sailors identify the south-eastern shore of Hong Kong Island.
走近鶴咀燈塔，會看到圓形花崗岩塔身和拱形入口。|Look closely at Cape D’Aguilar Lighthouse. Its granite tower is round and the doorway is arched.
這座燈塔在 1875 年開始服務。|The lighthouse first entered service in 1875.
後來重新亮燈，改用自動操作，已經是 1975 年。|It was 1975 when the light was relit with automatic operation.
兩個年份相差一百年，分別記錄首次亮燈和重新亮燈。|The dates, a century apart, record the first lighting and the relighting.
1|燈光幫助辨認香港島的哪一段海岸？|Which coast does the light help identify?|東南岸|South-east|西北岸|North-west|東北岸|North-east
2|哪項組合符合鶴咀燈塔？|Which pair identifies Cape D’Aguilar Lighthouse?|圓形塔身、拱門|Round tower and arched doorway|鋼架塔身、方門|Steel frame and square doorway|方形塔身、圓窗|Square tower and portholes
2|塔身的主要材料是甚麼？|What material forms the tower?|花崗岩|Granite|結構鋼|Structural steel|紅磚|Red brick
4|1975 年記錄的是哪件事？|Which event belongs to 1975?|重新亮燈並自動操作|Relit with automation|首次投入服務|First entered service|改建為住所|Converted into housing
5|由第一次亮燈到重新亮燈，相隔多久？|How far apart were the two lightings?|一百年|100 years|十年|10 years|五十年|50 years
`)
tour('fort',`
大嶼山東涌炮台的大炮很搶眼，這次先看看入口。|The cannons at Tung Chung Fort on Lantau stand out. This time, start at the gate.
入口上方的花崗石額記下了 1832 這個年份。|The granite inscription above the entrance records the year 1832.
炮台原為海防而設。清軍撤離後，這裏曾作警署。|The fort defended the coast. After Qing troops left, it served as a police station.
這裏甚至有一段時間供學生上課！|For a time pupils even came here to school.
想知道何時有讀書聲，便要把眼前實物和不同年代的紀錄配合來看。|To date the school days, combine physical clues with records from different periods.
1|東涌炮台在哪個島上？|Which island is home to the fort?|大嶼山|Lantau Island|香港島|Hong Kong Island|燈籠洲|Tang Lung Chau
2|在哪裏可以找到 1832 年的線索？|Where would you look for the year 1832?|入口上的石額|Stone inscription above the entrance|大炮的輪子|Cannon wheels|旗杆底部|Flagpole base
3|大炮最能支持哪個早期用途？|What early role do the cannons support?|海岸防衞|Coastal defence|氣象觀測|Weather observation|測量時間|Timekeeping
4|哪兩項都是後來的用途？|Which two were later uses of the fort?|警署和學校|Police station and school|法院和醫院|Court and hospital|電車廠和碼頭|Tram depot and pier
5|要查明何時有學生上課，應補充哪項資料？|What would help date the school period?|有年份的校務紀錄|Dated school records|入口石額的尺寸|Size of the inscription|炮台大門的顏色|Colour of the gate
`)
tour('police',`
尖沙咀廣東道有個地方以「1881」命名，這是落成年份嗎？|A place on Canton Road in Tsim Sha Tsui bears the number 1881. Was that its completion year?
古蹟紀錄指出，前水警總部在 1884 年落成。|Heritage records put completion of the former Marine Police Headquarters in 1884.
這裏既供水警辦公，也有報時塔（圓屋）向港內船隻報時。|Alongside the offices, a Time Ball Tower gave ships in the harbour a time signal.
2009 年活化工程完成，項目用了「1881 Heritage」這個名字。|Revitalisation was completed in 2009 under the name 1881 Heritage.
項目名字容易記，但必須和歷史建築的落成年份分開。|The name is memorable. Keep the project name and the building’s completion date distinct.
1|「1881」這個數字在哪裏出現？|Where did we encounter the number 1881?|廣東道的活化項目名稱|The Canton Road project name|報時塔的時鐘|A clock on the tower|海港深度紀錄|A harbour depth record
2|依據古蹟紀錄，總部何時落成？|When did the heritage record date completion?|1884 年|1884|1881 年|1881|2009 年|2009
3|報時塔主要為誰提供訊號？|Who used the signals from the Time Ball Tower?|港內船員|Sailors in the harbour|山頂乘客|Peak passengers|球場觀眾|Sports spectators
4|2009 年完成的是哪項工程？|What was finished in 2009?|活化工程|Revitalisation|最初的總部大樓|The original headquarters|首條鐵路|The first railway
5|哪一組標示最準確？|Which labels are most accurate?|1881 是名稱，1884 是落成年份|1881 in the name, completed 1884|1881 落成，1884 活化|Built 1881, revitalised 1884|1881 活化，2009 落成|Revitalised 1881, built 2009
`)
tour('tai',`
從中環荷李活道望向大館，最先看見的是舊警察總部大樓。|Approaching Tai Kwun from Hollywood Road, look up at the old Police Headquarters Block.
大樓於 1919 年落成。裏面還有一座更早的營房大樓，建於 1864 年。|The block dates to 1919. Behind it stands the older Barrack Block, dating to 1864.
這一帶除了中區警署，還有中央裁判司署。|The Central Magistracy stood alongside the Central Police Station.
走進建築群，還可以看見域多利監獄的建築。|Farther inside the complex are buildings of Victoria Prison.
2018 年大館開放。在這裏走一趟，猶如翻看不同年代的相簿。|Tai Kwun opened in 2018. A walk through it spans several periods.
1|從荷李活道先看到哪幢舊樓？|Which building faces the approach from Hollywood Road?|警察總部大樓|Police Headquarters Block|營房大樓|Barrack Block|大會堂低座|City Hall Low Block
2|營房大樓與總部大樓，誰的歷史較長？|Which of the two blocks is older?|1864 年的營房大樓|1864 Barrack Block|1919 年的總部大樓|1919 Headquarters Block|兩座同年建成|Both built the same year
3|哪一處和審理案件有關？|Which part of the complex dealt with court cases?|中央裁判司署|Central Magistracy|營房大樓|Barrack Block|檢閱廣場|Parade Ground
4|大館建築群包括哪座昔日監獄？|Which former prison is part of Tai Kwun?|域多利監獄|Victoria Prison|赤柱監獄|Stanley Prison|荔枝角收押所|Lai Chi Kok Reception Centre
5|為甚麼不宜把所有大樓標為 2018 年建成？|Why not label all these blocks “built in 2018”?|那年大館開放，舊樓早已建成|Tai Kwun opened then, the blocks were older|全部建於 1919 年|All were built in 1919|那年只完成營房大樓|Only the barracks opened then
`)
tour('yamen',`
穿過九龍寨城公園的庭院，便來到昔日官員辦公的衙門。|Cross a courtyard in Kowloon Walled City Park to reach the yamen, a former government office.
眼前的庭院，只佔當年寨城一小部分。|This courtyard occupied just one small part of the old Walled City.
1987 年，政府宣布清拆寨城，改建公園。|In 1987 the government announced clearance of the Walled City for a park.
衙門獲保留和修復，所以今天仍然看得見。|The yamen survived because it was retained and restored.
要了解從前建築有多密集，可找出清拆前的全景照比較。|For evidence of the old city’s density, compare a wide photograph from before clearance.
1|「衙門」原是甚麼地方？|What was the yamen used for?|官員辦公|Officials’ offices|族人祭祖|Ancestral worship|碼頭候船|Waiting for ferries
2|庭院照片包含多少寨城範圍？|How much of the old city does the courtyard photo represent?|其中一小部分|A small part|全部街道|Every street|完整外圍城牆|All outer walls
3|1987 年政府宣布的計劃是甚麼？|What did the government announce in 1987?|清拆後改建公園|Clearance for a park|改作新機場|Building a new airport|原址擴建衙門|Expanding the yamen
4|今天為甚麼仍能看到衙門？|Why is the yamen still visible?|原建築保留和修復|It was retained and restored|整座寨城都沒有清拆|Nothing in the city was cleared|由另一區搬來|It was moved from another district
5|要比較清拆前的樓宇密度，哪張相片最合用？|Which photo best shows density before clearance?|當時的全景照|A wide view from that period|今天庭院的近照|Today’s courtyard close-up|大門石刻特寫|A detail of the doorway
`)
tour('iron',`
汲水門附近的燈籠洲有座鋼架燈塔，船員晚上靠它認路。|A steel-framed lighthouse on Tang Lung Chau near Kap Shui Mun guides sailors at night.
燈塔於 1912 年開始服務，頂部有白色燈室。|The light entered service in 1912. Its white lantern room sits at the top.
旁邊的小屋是守塔員的住所。|The small building next to the tower housed the keeper.
島上淡水有限，下雨時，雨水順着屋頂流入地下水箱。|Fresh water was scarce. Rain ran off the roof into an underground tank.
同一個小島上，塔頂照顧船員，屋頂照顧島上的人。|On one island, the tower top helped sailors and the house roof helped the keeper.
1|辨認燈籠洲燈塔，應找哪種結構？|What structure identifies the Tang Lung Chau light?|鋼架|Steel frame|圓形花崗岩塔身|Round granite shaft|紅磚鐘樓|Red-brick clock tower
2|1912 年開始服務的燈室位於哪裏？|Where is the lantern room that went into service in 1912?|鋼架頂部|Top of the steel tower|地下水箱旁|Beside the tank|住所門口|House entrance
3|塔旁小屋原來供誰使用？|Who used the house beside the tower?|守塔員|Lighthouse keeper|候船旅客|Ferry passengers|觀星遊人|Visitors watching stars
4|島上缺乏淡水時，怎樣儲水？|How did the islanders store fresh water?|屋頂集雨，流進地下水箱|Roof runoff into an underground tank|鋼架抽取海水|Steel frame pumped seawater|從燈室接駁河流|Lantern connected to a river
5|哪組配對符合島上的兩種需要？|Which pair matches the island’s two needs?|塔頂引航，屋頂集雨|Light for navigation, roof for rain|塔頂集雨，屋頂報時|Tower for rain, roof for time|塔頂住宿，屋頂引航|Tower for lodging, roof for navigation
`)

tour('sky',`
前往尖沙咀天文台道，找一座兩層高的舊樓。|On Observatory Road in Tsim Sha Tsui, look for a two-storey historic building.
沿着長廊，有一排拱形窗戶。這裏就是香港天文台。|A row of arched windows lines a long veranda. This is the Hong Kong Observatory.
天文台於 1883 年成立，技術和業務部門後來遷往附近的新樓。|The Observatory was founded in 1883. Its technical and operational teams later moved to a new block nearby.
留意紅色氣球下方，草地上放了多種氣象儀器。|Look below the red balloon. Several weather instruments stand on the grass.
要查明每件儀器的位置，應對照當時的照片和紀錄。|Compare photographs and records from that time to locate each instrument.
1|在天文台道要找多少層的舊樓？|How tall is the old block on Observatory Road?|兩層|Two storeys|四層|Four storeys|八層|Eight storeys
2|哪個細節有助從照片認出舊樓？|Which detail identifies the historic building?|長廊和拱窗|Veranda and arched windows|弧形騎樓和招牌|Curved balconies and a shop sign|藍色外牆和圓頂|Blue walls and a dome
3|1883 年記錄的是甚麼？|What does 1883 record?|天文台成立|Observatory founded|業務部門遷出|Operations moved|屋頂儀器更換|Rooftop equipment replaced
3|技術部門後來遷往哪裏？|Where did the technical staff move?|附近的新樓|A new block nearby|山頂的舊別墅|A former Peak residence|訊號山的塔內|Inside Signal Hill Tower
5|怎樣查明儀器當時的位置？|How could you check where an instrument stood?|對照當時照片和紀錄|Compare photos and records from then|只看建築外牆顏色|Check the wall colour alone|只看天文台成立日期|Use the founding date alone
`)
tour('court',`
中環昃臣道的圓頂和石柱背後，是開庭還是開會的地方？|Behind the dome and columns on Jackson Road, did judges or lawmakers meet?
舊最高法院大樓在 1912 年啟用，法官在這裏審理案件。|The old Supreme Court Building opened in 1912 for judges to hear cases.
1985 至 2011 年間，這裏曾用作立法機關的會議廳。|From 1985 to 2011, the legislature met here.
2015 年，這座大樓重新用作法院。|The building returned to court use in 2015.
如果照片拍於 2000 年，記得對照時間線，再寫相片說明。|For a picture taken in 2000, check the timeline before you write its caption.
1|從街外可見哪組建築特徵？|Which features mark the street view?|圓頂和石柱|Dome and stone columns|鋼架和燈室|Steel frame and lantern|梯級和煤氣燈|Steps and gas lamps
2|1912 年開幕時，誰在大樓裏工作？|Who worked here at its 1912 opening?|法官|Judges|守塔員|Lighthouse keepers|電車司機|Tram drivers
3|2000 年拍攝的照片應配哪個用途？|Which use fits a photograph taken in 2000?|立法機關會議廳|Legislative chamber|剛開幕的法院|Newly opened court|圖書館閱覽室|Library reading room
4|哪一年重新作法院之用？|When did court use resume?|2015 年|2015|1985 年|1985|2011 年|2011
5|外形相近的兩張照片，要靠甚麼區分用途？|What helps label uses in two similar-looking photos?|拍攝年份和用途時間線|Photo dates and a timeline|石柱的數目|Number of columns|圓頂的顏色|Colour of the dome
`)
tour('hku',`
在香港大學本部大樓，試沿中央鐘樓畫一條直線。|At the University of Hong Kong’s Main Building, draw an imaginary line down the clock tower.
左右兩側的小塔和一排排窗戶，是否互相呼應？|Look left, then right. Notice how the small towers and rows of windows echo one another.
這種安排稱為左右對稱，鐘樓就是中軸。|The facade is symmetrical. The clock tower marks the central axis.
這座紅磚大樓在 1910 年動工，1912 年落成。|Construction of the red-brick building began in 1910 and finished in 1912.
想數清楚窗戶，得找一幅拍下整個正面的照片。|To count the windows, find a photo showing the entire front of the building.
1|畫中軸線，應穿過哪個部分？|Where should you draw the centre line?|中央鐘樓|Central clock tower|最左邊的小塔|Far left turret|右邊第一扇窗|First window on the right
2|哪些細節適合用來比較左右兩翼？|Which features best compare the two wings?|小塔和窗列|Turrets and window rows|行人的數量|Number of pedestrians|樹木的影子|Shadows of the trees
3|照片顯示哪種立面布局？|What arrangement does the facade show?|左右對稱|Bilateral symmetry|螺旋向上|An upward spiral|一側全部退後|One side set far back
4|從動工到落成跨越多少年？|How far apart were start and completion years?|兩年|Two years|十二年|Twelve years|二十年|Twenty years
5|要核實窗戶數量，應選用甚麼資料？|Which evidence would help you count the windows?|完整的實景立面照|A full facade photograph|鐘樓鐘面特寫|A clock-face close-up|大學校名|The university name
`)
tour('hall',`
到中環香港大會堂聽音樂會，應前往高座還是低座？|For a concert at Hong Kong City Hall in Central, do you go to the High Block or the Low Block?
愛丁堡廣場前兩座樓一高一低，旁邊還有紀念花園。|At Edinburgh Place, the two blocks differ in height. Beside them is a memorial garden.
這三部分組成 1962 年開幕的香港大會堂。|These three parts make up Hong Kong City Hall, opened in 1962.
音樂廳和劇院原來都在低座。|Both the Concert Hall and the Theatre are in the Low Block.
高樓不一定容納大型表演場地，出發前要核對場地資料。|A tall building need not house a large stage. Check the venue details before setting off.
1|香港大會堂位於哪裏？|Where is Hong Kong City Hall?|中環|Central|尖沙咀|Tsim Sha Tsui|啟德|Kai Tak
2|高座和低座旁邊還有甚麼？|What sits beside the two blocks?|紀念花園|Memorial garden|飛機跑道|Airport runway|電車廠|Tram depot
3|大會堂在何年開幕？|When did City Hall open?|1962 年|1962|1912 年|1912|1989 年|1989
4|看戲劇和聽音樂會，應走向哪座？|Which block houses both theatre and concerts?|低座|Low Block|高座|High Block|兩項分在不同座|One venue in each block
5|哪種方法較能準確找出音樂廳？|How would you locate the Concert Hall reliably?|把場地資料和兩座樓的位置配對|Match venue details to the blocks|選最高的一座|Pick the taller block|量度花園面積|Measure the garden
`)
tour('tea',`
香港公園有座白色大屋。看看玻璃櫃裏，你猜這裏展出甚麼？|A white house stands in Hong Kong Park. Look in the glass case. What is on display?
這裏是茶具文物館，博物館於 1984 年開幕。|This is the Flagstaff House Museum of Tea Ware, which opened in 1984.
大屋早於 1846 年建成，當時是三軍司令的官邸。|The house was built in 1846 as the residence of the Commander of the British Forces.
大屋比博物館早了超過一百年。|The house predates the museum by more than a century.
同一座大樓，先是住所，後來用作收藏和展示茶具。|The same building changed from a home into a place to collect and display tea ware.
1|玻璃櫃內的展品提示哪一項活動？|What do the objects in the glass case suggest you can do here?|欣賞茶具|Viewing tea ware|觀測天氣|Observing weather|觀看球賽|Watching a ball game
2|1984 年對這個地點有何意義？|What happened here in 1984?|博物館開幕|Museum opened|官邸建成|Residence completed|軍隊首次進駐|Troops first arrived
3|1846 年建成時，大樓有甚麼用途？|What was the building for in 1846?|三軍司令官邸|Commander’s residence|茶具展館|Tea ware gallery|最高法院|Supreme Court
4|建築物比博物館早了多久？|How much older is the building than the museum?|超過一百年|More than a century|剛好五十年|Exactly fifty years|少於十年|Less than ten years
5|怎樣為兩種用途排序？|In what order did the uses occur?|先居住，後展覽|Residence, then exhibition|先展覽，後居住|Exhibition, then residence|兩者同年開始|Both began together
`)
tour('mary',`
九龍塘窩打老道上，紅磚外牆加一座高塔，認得瑪利諾修院學校嗎？|Red brick and a single tall tower. Can you spot Maryknoll Convent School on Waterloo Road in Kowloon Tong?
要慶祝學校生日，應該從哪一年開始計算？|Which year should mark the school’s birthday?
1925 年，學校已經在柯士甸道創辦。|The school was founded on Austin Road in 1925.
1937 年，學校才遷入窩打老道的新校舍。|It moved into its new Waterloo Road premises in 1937.
學校和校舍的生日相差十二年。讀校史時，也要留意地址。|The school and these premises have birthdays twelve years apart. Check addresses as well as dates.
1|哪組特徵適合辨認校舍？|What identifies the school building?|紅磚外牆和高塔|Red brick and a tall tower|藍牆和騎樓|Blue walls and balconies|白色圓頂和石柱|White dome and columns
3|學校最初在哪條道路創辦？|Which road was home to the first school?|柯士甸道|Austin Road|窩打老道|Waterloo Road|薄扶林道|Pok Fu Lam Road
3|要紀念學校創辦，應以哪年起計？|Which year marks the school’s founding?|1925 年|1925|1937 年|1937|1912 年|1912
4|1937 年的校史照片最適合記錄哪件事？|What event fits an entry in the school history for 1937?|遷入窩打老道|Move to Waterloo Road|在柯士甸道創校|Founding on Austin Road|校舍改作博物館|Museum conversion
5|創校與遷入新校舍相隔多久？|How long between the founding and the move?|十二年|Twelve years|兩年|Two years|二十二年|Twenty-two years
`)

tour('bank',`
在中環花園道仰望中銀大廈，沿着一條斜線往上看。|On Garden Road in Central, follow a diagonal line up the Bank of China Tower.
斜線交叉，樓身逐節升高，頂部還有兩支尖細天線。|The diagonals cross. Sections rise in steps, ending in two slender antennae.
你猜建築師貝聿銘想起哪種植物？|Which plant might architect I. M. Pei have had in mind?
銀行的建築介紹說，靈感來自一節一節向上生長的竹。|The bank’s account describes bamboo growing upwards, one section at a time.
大廈在 1990 年正式開幕。外形可以觀察，設計意念還要參考介紹。|The tower opened in 1990. We can see the shape and check the design story in the record.
1|站在花園道，哪種線條引導視線往上？|Which lines draw your eye upwards?|交叉斜線|Crossing diagonals|一排圓窗|Rows of round windows|圓弧屋簷|Curving eaves
2|塔頂有多少支明顯的天線？|How many prominent antennae rise from the top?|兩支|Two|一支|One|四支|Four
3|導賞提到哪位建築師？|Which architect is named in the film?|貝聿銘|I. M. Pei|安藤忠雄|Tadao Ando|扎哈・哈迪德|Zaha Hadid
4|銀行以哪種植物解釋逐節向上的設計？|What inspired the tower’s rising sections?|竹|Bamboo|榕樹|Banyan|松樹|Pine
5|怎樣核實 1990 年開幕大樓的設計意念？|How could you check the design intent behind the tower opened in 1990?|翻查銀行的建築介紹|Consult the bank’s design account|只數天線數量|Count the antennae|從路牌推算|Read the street sign
`)
tour('ifc',`
在中環金融街，試試用手指描出國際金融中心二期的塔頂。|On Finance Street in Central, trace the top of Two International Finance Centre with a finger.
接近頂樓，輪廓逐漸收窄，轉角圓潤。|The outline narrows near the top and the corners are rounded.
怎樣證明 2003 年已有人在這座大樓辦公？|How can we show that people were working here in 2003?
香港金融管理局年報記載，該年 11 月，辦事處遷入大樓。|The Hong Kong Monetary Authority’s annual report records the move into the tower that November.
搬遷紀錄可以證明當時已有辦公空間可用。要找動工日期，還要查工程資料。|A move confirms usable office space by then. The start of construction takes an engineering record.
1|要尋找國金二期，應到哪裏？|Where would you look for Two IFC?|中環金融街|Finance Street, Central|西九龍柯士甸道西|Austin Road West|灣仔海旁|Wan Chai waterfront
2|接近塔頂時，輪廓怎樣變化？|How does the outline change near the top?|收窄，轉角圓潤|Narrows with rounded corners|展開成兩翼|Spreads into wings|變成倒金字塔|Forms an inverted pyramid
4|哪個機構的年報記錄遷入辦事處？|Whose annual report documents the move?|香港金融管理局|Hong Kong Monetary Authority|香港天文台|Hong Kong Observatory|香港房屋委員會|Hong Kong Housing Authority
4|辦事處在 2003 年哪個月遷入？|In which month of 2003 did the offices move?|11 月|November|1 月|January|7 月|July
5|遷入日期最能支持哪項推論？|What does the move-in date best support?|當時已有辦公空間可用|Offices were usable by then|同日開始動工|Work started that very day|同日完成所有樓層|All floors finished that day
`)
tour('icc',`
維港兩岸都有高樓。想找環球貿易廣場，應望向哪一岸？|Towers rise on both shores of Victoria Harbour. Which side is home to ICC?
地圖顯示，環球貿易廣場在西九龍柯士甸道西，國金二期在港島。|The International Commerce Centre is on Austin Road West in West Kowloon. Two IFC is across on Hong Kong Island.
看看環球貿易廣場的下半部和頂部，留意輪廓的變化。|Compare the outline near the base with the top of ICC.
裏面有人辦公、有旅客入住酒店，還設有觀景設施。|Inside there are offices, hotel rooms for visitors and observation facilities.
發展商記錄整個項目在 2010 年完成。一座高樓可以有多種用途。|The developer records completion of the project in 2010. A tower can serve many purposes.
2|環球貿易廣場位於哪一岸？|On which side of the harbour is ICC?|九龍一側|Kowloon|港島一側|Hong Kong Island|大嶼山一側|Lantau Island
2|哪條道路有助定位這幢樓？|Which road helps locate this building?|柯士甸道西|Austin Road West|金融街|Finance Street|花園道|Garden Road
2|哪座高樓和環球貿易廣場隔海相望？|Which tower stands across the harbour from ICC?|國金二期|Two IFC|紅磡香港體育館|Hong Kong Coliseum|香港故宮文化博物館|Hong Kong Palace Museum
4|哪組設施最能說明大廈用途多元？|Which combination shows mixed use?|辦公室、酒店和觀景設施|Offices, hotel and viewing facilities|法庭、議事廳和圖書館|Courts, chamber and library|影院、機場和車廠|Cinema, airport and depot
5|2010 年是甚麼紀錄所指的年份？|What does 2010 mean in this record?|發展商記錄項目完成|Developer marks completion|金管局遷入|Monetary Authority moves in|舊站房拆卸|Old station demolished
`)
tour('hsbc',`
有些大樓隱藏骨架，中環皇后大道中的滙豐總行卻可見不少支架。|Some towers hide their frames. The HSBC Main Building on Queen’s Road Central shows many supports.
先沿橫線看，再找斜線。斜撐把立面分成幾段。|Trace the horizontal lines and then the diagonals. The braces divide the facade into sections.
滙豐的建築紀錄提到，工程使用了大量結構鋼材。|HSBC’s account describes the large amount of structural steel used.
這座新總行於 1986 年開幕。|The new headquarters opened in 1986.
只看照片能計算鋼材用量嗎？還需要查閱工程紀錄。|Could a photograph tell you the quantity of steel? Check the engineering records.
1|哪條街道旁可以看見這座總行？|Which road is this headquarters on?|皇后大道中|Queen’s Road Central|皇后大道東|Queen’s Road East|石水渠街|Stone Nullah Lane
2|哪種構件把立面分成幾段？|What divides the facade into sections?|外露斜撐|Exposed diagonal braces|小圓窗|Small round windows|重簷|Double eaves
3|建築紀錄特別提到哪種材料？|Which material is highlighted in the record?|結構鋼材|Structural steel|花崗石額|Granite tablet|青瓦|Roof tiles
4|1986 年在這裏發生甚麼事？|What happened here in 1986?|新總行開幕|New headquarters opened|新車廠啟用|New tram depot opened|金管局遷入|Monetary Authority moved in
5|要知道鋼材的準確用量，哪項資料較可靠？|What would best establish the amount of steel?|工程用料紀錄|Engineering material records|立面相片的顏色|Colour of the facade|模型的重量|Weight of the model
`)
tour('jardine',`
中環康樂廣場有幢大樓，外牆像一張布滿圓孔的紙。|On Connaught Place in Central, a tower looks like a sheet punched with circles.
走近一看，每個圓孔都是一扇窗。這就是怡和大廈。|Up close, each circle is a window. This is Jardine House.
業主在 2023 年慶祝大廈落成五十周年。|In 2023 the owner celebrated fifty years since completion.
從 2023 減去 50，推算出落成年份是 1973 年。|Subtract fifty from 2023. The completion year works out to 1973.
圓窗幫助辨認大樓，周年紀錄幫助核實年份。|Windows identify the building. The anniversary record helps establish a date.
1|怡和大廈位於哪裏？|Where is Jardine House?|中環康樂廣場|Connaught Place|中環愛丁堡廣場|Edinburgh Place|尖沙咀訊號山|Signal Hill
2|立面上密密排列的圓孔是甚麼？|What are the circles covering the facade?|窗戶|Windows|燈具|Light fittings|時鐘|Clocks
3|業主在 2023 年慶祝多少周年？|Which anniversary was celebrated in 2023?|五十周年|50th|四十周年|40th|七十周年|70th
4|依照周年紀錄推算，哪年落成？|Which completion year follows from that anniversary?|1973 年|1973|1983 年|1983|1963 年|1963
5|照片與周年紀錄怎樣互相補充？|How do the two sources complement each other?|用窗形認樓，以周年推算年份|Window shape identifies, anniversary dates|以圓窗數量推算樓齡|Count windows to date the tower|以周年數目推算樓層|Use the anniversary as the floor count
`)
tour('choi',`
來到牛池灣彩虹邨，有人拍攝球場，有人喜歡樓宇的色彩。|At Choi Hung Estate in Ngau Chi Wan, some people photograph the court and others the colours.
往上看，球場後有一排排窗戶。每扇窗後面都可能住着一個家庭。|Look up from the court. The rows of windows behind it belong to people’s homes.
房屋委員會記錄彩虹邨在 1962 至 1964 年間落成。|Housing Authority records date the estate’s completion to the period 1962–64.
從球場望過去，一張照片便拍下街坊居住和打球的地方。|From the court, one photo can show both where people live and where they play.
要知道整個屋邨的布局，還要讀平面圖，不能只看照片的一角。|For the layout of the entire estate, add a site plan to the photograph of one corner.
1|哪個地名有助定位彩虹邨？|Which area helps locate Choi Hung Estate?|牛池灣|Ngau Chi Wan|紅磡灣|Hung Hom Bay|銅鑼灣|Causeway Bay
2|球場後方一排排的窗戶屬於甚麼？|What do the rows of windows behind the court belong to?|住宅樓|Residential blocks|球場看台|Stadium stands|商場櫥窗|Shop displays
3|房委會記錄的落成時期是哪一段？|Which period does the Housing Authority record?|1962 至 1964 年|1962–64|1920 至 1950 年代|1920s–50s|1985 至 2011 年|1985–2011
4|從球場拍攝的照片包含哪兩種生活空間？|Which two spaces are visible in the photograph taken from the court?|住宅與球場|Housing and court|商場與車廠|Mall and depot|學校與碼頭|School and pier
5|要看清全部樓宇怎樣排列，還要找甚麼？|What would show how all the blocks are arranged?|屋邨平面圖|Estate plan|一排窗戶的近照|A detail of one row of windows|球場地面花紋|Court markings
`)

tour('expo',`
隔海望向灣仔。有沒有看見一大一小兩片曲面，像一對伸出的翅膀？|Look across the harbour to Wan Chai. Can you see two curved surfaces, one bigger, reaching out like wings?
那是香港會議展覽中心。換一個角度，看看屋頂怎樣重疊。|That is the Hong Kong Convention and Exhibition Centre. Turn for a closer look at the overlapping roofs.
場地的圖集記錄了會展中心在 1988 年開幕。|The venue’s photo collection records its opening in 1988.
九年後，到了 1997 年，會展中心才首次擴建。|The first extension followed nine years later, in 1997.
擴建改變了哪部分？先找擴建前後角度相近的照片，才容易比較。|What did the extension change? Compare photos taken from similar angles before and after the work.
1|隔海尋找會展中心，應望向哪裏？|Which waterfront should we look towards to find the centre?|灣仔|Wan Chai|尖沙咀|Tsim Sha Tsui|西九文化區|West Kowloon Cultural District
2|從另一角度看，兩片屋頂有甚麼關係？|What does the second view reveal about the two roofs?|大小不同，局部重疊|Unequal in size, partly overlapping|一樣大，中間留空|Equal in size, with a gap|上下相連，構成圓球|Joined to form a sphere
3|圖集中的 1988 年記錄了甚麼？|What does 1988 mark in the venue’s records?|會展中心開幕|The centre opened|首次擴建|The first extension|擴建九周年|Nine years after the extension
4|「開幕九年後首次擴建」配合哪一對年份？|Which pair fits a first extension nine years after opening?|1988 至 1997 年|1988 to 1997|1988 至 1998 年|1988 to 1998|1997 至 2006 年|1997 to 2006
5|要分辨海旁哪部分是擴建的，怎樣選兩張照片？|Which pair of images best reveals the waterfront extension?|擴建前後，拍攝角度相近|Before and after, similar angles|同日拍攝，分別是日景和夜景|Day and night on the same date|同年拍攝，一張近照一張遠景|Close and distant views in the same year
`)

tour('space',`
尖沙咀梳士巴利道上有一隻「大白蛋」。你估裏面有甚麼？|An enormous white “egg” sits on Salisbury Road, Tsim Sha Tsui. What might be inside?
原來是香港太空館！館方也用「蛋形」來形容圓頂。|It is the Hong Kong Space Museum. The museum itself describes the dome as egg-shaped.
從馬路對面看，圓頂旁還有一座方形建築。|From across the road, notice the box-shaped building beside the dome.
太空館於 1977 年動工，到了 1980 年才啟用。|Construction started in 1977. The museum opened in 1980.
若在動工那年就來參觀，你便早到了三年。|Visitors arriving in the year construction began would have been three years early.
1|要在街上尋找「大白蛋」，應到哪裏？|Which street should we visit to find the “white egg”?|梳士巴利道|Salisbury Road|彌敦道|Nathan Road|荷李活道|Hollywood Road
2|館方用「蛋形」來形容建築哪部分？|Which part does the museum describe as egg-shaped?|圓頂|The dome|入口的門框|The entrance frame|旁邊的樓宇|The neighbouring block
3|從側面看，圓頂與甚麼形狀並列？|Seen from the side, which shape sits beside the dome?|方形建築|A box-shaped block|細長尖塔|A thin spire|另一個同樣大的圓頂|An equally large dome
4|哪一個標籤適合貼在 1977 年的時間線上？|Which label belongs at 1977 on the timeline?|開始建造太空館|Construction began|太空館啟用|The museum opened|啟用三周年|Third anniversary of opening
5|按兩個年份推算，太空館從動工到啟用相隔多久？|How many years separate the start of work and the opening?|三年|Three years|兩年|Two years|四年|Four years
`)

tour('culture',`
想像自己是一隻海鷗，飛到尖沙咀海旁，俯瞰香港文化中心。|Imagine being a gull above the Tsim Sha Tsui waterfront, looking down at the Hong Kong Cultural Centre.
從中間沿着屋頂的弧線看，兩端漸漸向上翹起。|Follow the roof’s curve from the middle. It sweeps up at both ends.
館方形容，從空中看，這個輪廓就像展翅的鳥。|From the air, the building resembles a bird spreading its wings, according to the centre.
香港文化中心在 1989 年正式揭幕。|The Hong Kong Cultural Centre officially opened in 1989.
「展翅」形容外形。要證明屋頂真的能移動，還要找出機械裝置的證據。|“Spreading its wings” describes the shape. To show the roof actually moves, look for evidence of machinery.
1|導賞邀請你從哪個方向觀察文化中心？|Which viewpoint does the tour invite you to try?|從空中向下望|Looking down from the air|從地面仰望門廊|Looking up at a porch|從大堂望向海港|Looking out from the foyer
2|沿屋頂由中間望向兩旁，弧線怎樣變化？|How does the roofline change from the middle to either side?|兩端逐漸上揚|Both ends rise|兩端逐漸下降|Both ends fall|一直保持水平|It stays level
3|館方把這個輪廓比作甚麼？|What comparison does the centre make?|一隻展翅的鳥|A bird with wings spread|一隻蛋|An egg|一艘平底船|A flat-bottomed boat
4|1989 年是文化中心的哪個年份？|Which event took place at the centre in 1989?|正式揭幕|Official opening|開始擴建|Start of an extension|屋頂首次開合|First opening of a movable roof
5|要查證屋頂會否移動，哪項資料最有幫助？|What would best test whether the roof moves?|屋頂機械裝置的設計圖|Plans of the roof’s machinery|以「展翅」為題的海報|A poster about spreading wings|揭幕紀念印章|A stamp marking the opening
`)

tour('mplus',`
到博物館看展覽，一定要先走進大門嗎？|Must you walk through a museum’s doors to see an exhibition?
來到西九文化區，看看面向維港的那幅大牆。這就是 M+。|Look at the large wall facing Victoria Harbour in the West Kowloon Cultural District. This is M+.
外牆上裝有許多發光二極管，可以播放流動影像作品。|The wall is fitted with many light-emitting diodes (LEDs) that can display moving image works.
博物館於 2021 年開放，連外牆也可以成為展覽空間。|The museum opened in 2021. Even its outer wall can be an exhibition space.
照片只記下片刻。要知道某晚播放了哪件作品，還得查閱展覽紀錄。|A photo captures one instant. To identify the work shown on a given night, check exhibition records.
4|在博物館外，觀眾也有機會在哪裏看到作品？|Where might people see art without entering the museum?|外牆上|On the outer wall|地下展廳內|In an underground gallery|館內放映室|In an indoor cinema
2|哪項描述讓你在西九找到播放作品的外牆？|Which clue locates the display wall in West Kowloon?|面向維多利亞港|It faces Victoria Harbour|面向山頂纜車站|It faces the Peak Tram station|位於室內天井|It faces an indoor courtyard
3|外牆靠哪種裝置播放流動影像？|What enables the wall to show moving images?|發光二極管|Light-emitting diodes|金屬百葉窗|Metal louvres|彩色玻璃磚|Coloured glass blocks
4|導賞中的 2021 年記錄了哪件事？|Which event does 2021 refer to in this tour?|M+ 博物館開放|M+ opened|M+ 成立五十周年|The fiftieth anniversary of M+|西九所有場館同時開幕|All West Kowloon venues opened together
5|怎樣查證某晚外牆上播放了哪件作品？|How would you identify the work shown on the facade on a particular night?|核對當晚的展覽紀錄|Check that night’s exhibition records|只看白天拍攝的外牆|Look at a daytime wall photo|查閱大樓的高度|Look up the building’s height
`)

tour('palace',`
西九文化區有一座大樓，上闊下窄，外牆還有一道道橫紋。|Look for a building in West Kowloon that widens towards the top and has horizontal bands.
認着這個輪廓，就能找到香港故宮文化博物館。|That silhouette will help you find the Hong Kong Palace Museum.
館方的開幕資料記錄，博物館於 2022 年 7 月向公眾開放。|The museum’s opening announcement records that it opened to the public in July 2022.
當時館內共有九個展廳。只數外牆的橫紋，能數出展廳嗎？|It had nine galleries then. Could you count them just by looking at the bands outside?
外牆有助認路。要找齊九個展廳，一張館內平面圖更有用。|The facade helps you find the building. A floor plan helps you find all nine galleries inside.
1|從地面往上看，大樓的闊度怎樣變化？|How does the building’s width change towards the top?|上闊下窄|Wider at the top|上窄下闊|Narrower at the top|上下同樣闊|The same width throughout
2|在西九看到這幢有橫紋的大樓，應在地圖上標示甚麼？|Which label belongs on this banded building in West Kowloon?|香港故宮文化博物館|Hong Kong Palace Museum|M+ 博物館|M+|香港文化中心|Hong Kong Cultural Centre
3|開幕資料記錄了哪個公眾開放日期？|When did the museum open to the public, according to its announcement?|2022 年 7 月|July 2022|2021 年 7 月|July 2021|2022 年 1 月|January 2022
4|開館時，九這個數字代表甚麼？|What did the number nine count at opening?|展廳數目|Galleries|外牆橫紋數目|Bands on the facade|大樓入口數目|Entrances
5|要設計參觀所有展廳的路線，應先找哪項資料？|Which source would help plan a route through every gallery?|館內平面圖|An interior floor plan|大樓外形剪影|An exterior silhouette|西九海旁全景照片|A waterfront panorama
`)

tour('stadium',`
看看啟德體育園主場館的頂部。中央的開口會變大變小嗎？|Look at the roof of the Main Stadium in Kai Tak Sports Park. Can the opening in the middle change size?
這張照片拍於 2024 年，當時工程仍在進行。|This photograph was taken in 2024, while work was still under way.
到了 2025 年，參觀紀錄提到場館有一個可以開合的天幕。|A visit in 2025 documented a retractable roof that could open and close.
一張照片只能記錄拍攝那一刻的情況。|A single photograph shows the situation at just one moment.
如果由你拍攝，試把相機固定，從天幕打開一直拍到關上，便能看出變化。|Keep your camera still and film from the open position to the closed position to reveal the change.
1|要找天幕開合的線索，應先看場館哪裏？|Where should we look for a sign of a moving roof?|頂部中央的開口|The opening in the middle of the roof|入口旁的樓梯|The entrance steps|地面的球場線|The pitch markings
2|2024 年的照片記錄了場館哪個階段？|What stage is shown in the 2024 photograph?|工程進行中|Work in progress|場館啟用十周年|The tenth anniversary of opening|拆卸天幕後|After removal of the roof
3|哪項資料提到天幕能夠開合？|Which source records the roof’s ability to open and close?|2025 年的參觀紀錄|The 2025 visit record|2024 年的單張照片|The single 2024 photograph|球場座位分區圖|A seating plan
4|若只看一張場館照片，最多能判斷甚麼？|What can one photograph of the stadium establish?|拍攝一刻的天幕狀態|The roof’s state at that moment|天幕開合的速度|How fast the roof moves|每天開合的次數|How often it opens each day
5|哪一種拍法最清楚顯示開口大小的變化？|Which shot best shows a change in the opening’s size?|固定相機，連續拍攝開合過程|A steady continuous shot of the roof moving|一邊拍攝一邊放大開口|Zooming in as the shot progresses|從不同方向各拍一張近照|Close-ups from different angles
`)

