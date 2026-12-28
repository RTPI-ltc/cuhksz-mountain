// Regenerate the visitor directory from the same renderer and source camera
// order as the site. Optionally save every inspection view to a scratch path.
// TOUR_SHEETS='court gate' limits previews to the complete sheets that
// contain those cameras. Omit it for layout changes or a full rebuild.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const scratch=process.argv[3]
const jpgs={home:'home',lower:'lower',lake:'lake',upper:'upper',gate:'gate'}
const full={
  meetings:'lakeview-meetings',weststair:'lakeview-weststair',foodentry:'lakeview-foodentry',
  foodfoyer:'lakeview-foodfoyer',lakeview:'lakeview',whtable:'lakeview-table',
  whbench:'lakeview-bench',whfir:'lakeview-fir',whcrown:'lakeview-crown',
  lakecounter:'lakeview-counter',dumpling:'lakeview-dumpling',whmeat:'lakeview-meat',
  whother:'lakeview-other',whply:'lakeview-ply',lakeline:'lakeview-line',
  wharch:'lakeview-arch',whcloud:'lakeview-cloud',lakewindow:'lakeview-window',
  whhouses:'lakeview-houses',whledge:'lakeview-ledge',whdrink:'lakeview-drink',
  lakeseat:'lakeview-seat',wheast:'lakeview-east',whslats:'lakeview-slats',
  whstone:'lakeview-stone',lakeglass:'lakeview-glass',yogurt:'lakeview-yogurt',
  whlite:'lakeview-lite',hongli:'lakeview-hongli',shunde:'lakeview-shunde',
  huainan:'lakeview-huainan',braised:'lakeview-braised',
  loftyentrance:'lofty-entrance',lxouter:'lofty-outer',lxdoor:'lofty-door',
  lxcash:'lofty-cash',lofty:'lofty',lxfront:'lofty-front',
  lxside:'lofty-side',lxbooth:'lofty-booth',loftyart:'lofty-art',
  lxwater:'lofty-water',lxpass:'lofty-pass',loftybar:'lofty-bar',
  lxpickup:'lofty-pickup',lxdim:'lofty-dim',lxlights:'lofty-lights',
  lxfloor:'lofty-floor',lxinside:'lofty-inside',lxroomway:'lofty-roomway',
  loftysuite:'lofty-suite',lxsuite:'lofty-turntable',
  capsule:'time-space-capsule',tsentry:'ts-entry',tsslope:'ts-slope',
  tslift:'ts-lift',tsdirectory:'ts-directory',tscolonnade:'ts-colonnade',
  tscourt:'ts-court',tschairs:'ts-chairs',tslamp:'ts-lamp',
  tsdiner:'ts-diner',tsreturn:'ts-return',blackbox:'black-box',
  tsrear:'ts-rear',tswall:'ts-wall',tsfold:'ts-fold',
  tsrig:'ts-rig',tsdeck:'ts-deck',tscontrol:'ts-control',
  tsplatform:'ts-platform',tsdoors:'ts-doors',tslights:'ts-lights',
  tsin:'ts-in',
  printshop:'print-shop',printwalk:'print-walk',gbcentry:'gbc-entry',
  gbcdesk:'gbc-desk',gbcstool:'gbc-stool',gbcphoto:'gbc-photo',
  gbcreturn:'gbc-return',gbccorner:'gbc-corner',focusgate:'focus-gate',
  focusisland:'focus-island',focuscase:'focus-case',focustill:'focus-till',
  printblue:'print-blue',printback:'print-back',printpass:'print-pass',
  printceiling:'print-ceiling',printstairs:'print-stairs',
  salonseat:'salon-seat',placelounge:'place-lounge',shopcross:'shop-cross',
  shopreturn:'shop-return',salonlamp:'salon-lamp',salonpost:'salon-post',
  yellowwindow:'yellow-window',salonfront:'salon-front',skylightatm:'skylight-atm',
  bookshop:'book-shop',bookfront:'book-front',bookside:'book-side',
  bookposters:'book-posters',bookwindows:'book-windows',booktables:'book-tables',
  fmway:'fm-way',bookribs:'book-ribs',bookceiling:'book-ceiling',
  bookhistory:'book-history',bookrow:'book-row',bookreturn:'book-return',
  bookbench:'book-bench',booktower:'book-tower',
  retailentry:'retail-entry',
  giftroom:'gift-room',giftshirts:'gift-shirts',cardroom:'card-room',
  citic:'citic-branch',substeps:'sunken-stair',suarcade:'sunken-arcade',
  suway:'shaw-ramp',suupper:'sunken-promenade',sundeck:'sunken-deck',
  giftback:'gift-back',giftcubes:'gift-cubes',giftfan:'gift-fan',
  giftlights:'gift-lights',giftstock:'gift-stock',giftentrance:'gift-entrance',
  giftstone:'gift-stone',giftcross:'gift-cross',giftsoffit:'gift-soffit',
  cardwait:'card-wait',cardfest:'card-fest',cardbrand:'card-brand',
  cardchairs:'card-chairs',cardbench:'card-bench',cardfloor:'card-floor',
  cardlamp:'card-lamp',cardself:'card-self',carddoor:'card-door',
  familymart:'lower-familymart',fmstore:'lower-fmstore',
  fmseats:'lower-fmseats',lgstairs:'lower-lgstairs',fmcorner:'lower-fmcorner',
  fmbottom:'lower-fmbottom',fmlanding:'lower-fmlanding',fmlab:'lower-fmlab',
  fmbento:'lower-fmbento',fmcard:'lower-fmcard',fmgallery:'lower-fmgallery',
  lcpatio:'lower-lcpatio',lgfront:'lower-lgfront',lgdesk:'lower-lgdesk',
  lgmeasure:'lower-lgmeasure',lghall:'lower-lghall',lgclock:'lower-lgclock',
  lgwait:'lower-lgwait',lgporch:'lower-lgporch',lgbike:'lower-lgbike',
  lgcross:'lower-lgcross',lggreen:'lower-lggreen',lglane:'lower-lglane',
  lgup:'lower-lgup',lgdown:'lower-lgdown',
  shawpass:'shaw-d-pass',shawpool:'shaw-d-pool',shawcues:'shaw-d-cues',
  shawcueball:'shaw-d-cueball',shawgroup:'shaw-d-group',shawgreen:'shaw-d-green',
  shawgrey:'shaw-d-grey',shawblue:'shaw-d-blue',shawtv:'shaw-d-tv',
  shawbooks:'shaw-d-books',shawsofa:'shaw-d-sofa',shawwindows:'shaw-d-windows',
  shawfit:'shaw-d-fit',shawcardio:'shaw-d-cardio',shawdesk:'shaw-d-desk',
  shawweights:'shaw-d-weights',shawmat:'shaw-d-mat',shawexhibit:'shaw-d-exhibit',
  shawroomdoor:'shaw-d-roomdoor',shawroom:'shaw-d-room',shawdeskbed:'shaw-d-deskbed',
  shawlocker:'shaw-d-locker',shawcubicle:'shaw-d-cubicle',shawbedstep:'shaw-d-bedstep',
  shawbridge:'shaw-west-bridge',shawwest:'shaw-west-court',shawdoor:'shaw-west-door',shawe:'shaw-west-e',shawzen:'shaw-west-zen',shawspace:'shaw-west-space',shawstage:'shaw-west-stage',shawclass:'shaw-west-class',shawrocks:'shaw-west-rocks',
  shawletter:'shaw-west-letter',shawbulbs:'shaw-west-bulbs',shawcanopy:'shaw-west-canopy',
  shawlane:'shaw-west-lane',shawwestend:'shaw-west-westend',shawportal:'shaw-west-portal',
  shawporch:'shaw-west-porch',shawstairs:'shaw-west-stairs',shawscreen:'shaw-west-screen',
  shawpath:'shaw-west-path',shawloggia:'shaw-west-loggia',shawgold:'shaw-west-gold',
  shawlanding:'shaw-west-landing',shawrear:'shaw-west-rear',shawcourtairwest:'shaw-west-aerial',
  shawzenlight:'shaw-west-zenlight',shawbooth:'shaw-west-booth',shawstacks:'shaw-west-stacks',
  shawpa:'shaw-west-pa',shawfestival:'shaw-west-festival',shawribbons:'shaw-west-ribbons',
  shawbatik:'shaw-west-textile',
  shaweast:'shaw-east',ra:'research-a',startairshaw:'start-air-shaw',oldlawn:'start-lawn',
  tugable:'tu-gable',tuplates:'tu-plates',tualcove:'tu-alcove',
  tucanopy:'tu-canopy',tuback:'tu-back',tustairs:'tu-stairs',
  tupier:'tu-pier',
  lowercircle:'lower-court-circle',lowerlights:'lower-court-lights',lowerhoop:'lower-court-hoop',
  lowerfence:'lower-court-fence',lowerback:'lower-court-back',
  shawcrest:'shaw-east-crest',shawboard:'shaw-east-board',shawcgate:'shaw-east-cgate',
  shawclane:'shaw-east-clane',shawentry:'shaw-east-entry',shawfins:'shaw-east-fins',
  shawcfloor:'shaw-east-cfloor',shawlightwell:'shaw-east-lightwell',shawcourtsteps:'shaw-east-courtsteps',
  shawroofwalk:'shaw-east-roofwalk',shawcourtair:'shaw-east-courtair',shawturn:'shaw-east-turn',
  shawcorner:'shaw-east-corner',shawclock:'shaw-east-clock',shawmarker:'shaw-east-marker',
  shawstop:'shaw-east-stop',shawroad:'shaw-east-road',
  lawnpier:'axis-lawn-pier',lawnscroll:'axis-lawn-scroll',lawnshade:'axis-lawn-shade',
  lawnd:'axis-lawn-d',lawnbanner:'axis-lawn-banner',lawnstones:'axis-lawn-stones',
  lawnedge:'axis-lawn-edge',lawnrail:'axis-lawn-rail',lawnletter:'axis-lawn-letter',
  lawnturn:'axis-lawn-turn',lawnwalk:'axis-lawn-walk',
  shawfront:'shaw-a-front',
  shawphoto:'shaw-a-photo',
  shawband:'shaw-a-band',
  shawkeys:'shaw-a-keys',
  shawmusic:'shaw-a-music',
  shawdance:'shaw-a-dance',
  shawgame:'shaw-a-game',
  shawstudy:'shaw-a-study',
  saentrance:'shaw-a-entrance',sadesk:'shaw-a-desk',saletter:'shaw-a-letter',
  sadoor:'shaw-a-door',sahallway:'shaw-a-hallway',sadrums:'shaw-a-drums',
  sacurtain:'shaw-a-curtain',sapiano:'shaw-a-piano',saleaves:'shaw-a-leaves',
  saglass:'shaw-a-glass',sabar:'shaw-a-bar',samirror:'shaw-a-mirror',
  saland:'shaw-a-land',sa201:'shaw-a-201',
  shawmeals:'shaw-canteen-meals',shawsteps:'shaw-canteen-steps',shawhall:'shaw-canteen-hall',shawfood:'shaw-canteen-food',
  shawjiao:'shaw-canteen-jiao',shawarch:'shaw-canteen-arch',shawseats:'shaw-canteen-seats',shawcafe:'shaw-canteen-cafe',
  shglass:'shaw-canteen-glass',shslot:'shaw-canteen-slot',shtray:'shaw-canteen-tray',
  shbowl:'shaw-canteen-bowl',shcash:'shaw-canteen-cash',shnoodle:'shaw-canteen-noodle',
  shturn:'shaw-canteen-turn',shwood:'shaw-canteen-wood',shentrance:'shaw-canteen-entrance',
  shqueue:'shaw-canteen-queue',
  lingfit:'ling-gym-fit',lfrun:'ling-gym-run',lfround:'ling-gym-round',
  lingcardio:'ling-gym-cardio',lffloor:'ling-gym-floor',lfceiling:'ling-gym-ceiling',
  lfcross:'ling-gym-cross',lfdesk:'ling-gym-desk',lfwindow:'ling-gym-window',
  lfposter:'ling-gym-poster',lfrack:'ling-gym-rack',lfglass:'ling-gym-glass',
  lfturn:'ling-gym-turn',lfinside:'ling-gym-inside',lfweights:'ling-gym-weights',
  lfwalk:'ling-gym-walk',
  hcfront:'harmonia-c',hcdesk:'harmonia-reception',hclift:'harmonia-lift',hc2hall:'harmonia-corridor',
  hc203:'harmonia-c203',hc206:'harmonia-c206',hc206display:'harmonia-c206-display',hc207:'harmonia-boxing',
  hc207bag:'harmonia-bag',hc207side:'harmonia-facing',hc208:'harmonia-c208',hc209:'harmonia-c209',
  hc212:'harmonia-c212',hc721:'harmonia-dorm',hc721beds:'harmonia-bunk',hc721right:'harmonia-desks',
  hc803:'harmonia-wash',hc803rack:'harmonia-rack',hc803sink:'harmonia-basins',hc803dryer:'harmonia-dryer',
  hdfront:'harmonia-d',hdstair:'harmonia-d-stair',hdhall:'harmonia-d-hall',hdgarden:'harmonia-bamboo',
  hd202:'harmonia-d202',hd209:'harmonia-d209',hd206:'harmonia-206-dance',hd206low:'harmonia-exercise',
  hd206bar:'harmonia-barre',hd207:'harmonia-band',hd207stage:'harmonia-stage',hd207drum:'harmonia-drums',
  hd208:'harmonia-piano',hd208keys:'harmonia-d-keys',
  hbwell:'harmonia-gallery',hbgallery:'harmonia-corridor',hbtatami:'harmonia-205-door',
  hb203:'harmonia-203',hb203art:'harmonia-pool',hb204:'harmonia-204',hb204clock:'harmonia-sunset',
  hb205:'harmonia-205',hb205low:'harmonia-tatami',hb206:'harmonia-206',hb207:'harmonia-207',
  hb207play:'harmonia-table-tennis',hb208:'harmonia-208',hb209:'harmonia-209',
  ha104:'harmonia-104',ha105:'harmonia-105',ha105red:'harmonia-reading',ha105stand:'harmonia-books',
  ha107:'harmonia-107',ha107tea:'harmonia-seminar',ha110:'harmonia-110',ha110ink:'harmonia-brushes',
  ha110aisle:'harmonia-studio',halobby:'harmonia-lobby',
  harmonia:'harmonia-a',haroma:'haroma-approach',harmoniafood:'haroma-door',harmoniac:'harmonia-c',
  hboard:'haroma-noticeboard',hmat:'harmonia-court',hentry:'harmonia-entrance',hbside:'harmonia-b',hdesk:'harmonia-terrace',
  htunnel:'harmonia-pergola',hletter:'harmonia-letters',haromahall:'haroma-interior',
  ling:'ling-pool',lingroad:'ling-crossing',linglawn:'ling-lawn',lingsteps:'ling-timber',lingdoor:'ling-east',
  lingportal:'ling-portal',lingtext:'ling-couplet',linggarden:'ling-garden',lingbikes:'ling-cycles',
  lingbridge:'ling-tribune',lingwalls:'ling-west',lingramp:'ling-ramp',lingwindow:'ling-sky',
  lingcourt:'ling-court',lingair:'ling-air',lingmurals:'ling-murals',hillwalk:'ling-path',hillgazebo:'ling-hill',hillbeams:'ling-roof',
  oldgate:'original-entrance',wall:'original-wall',daoyuan:'dao-yuan',daosteps:'dao-yuan-steps',
  towert:'clock-t',towereaves:'clock-eaves',zhixin:'zhi-xin',timber:'zhi-ren-deck',startair:'start-aerial',
  leTian:'le-tian',zhiren:'zhi-ren',cide:'le-tian-studio',cidesteps:'le-tian-room',cidescreen:'le-tian-screen',
  home:'cover',gate:'diligentia',sign:'sign',court:'court',garden:'garden',
  stationair:'station-air',collegeair:'college-air',asky:'dili-a-roof',bsky:'dili-b-roof',
  dilicpoem:'dili-c-couplet',csky:'dili-c-roof',teasky:'gratia-street',busturn:'dili-roundabout',diliair:'dili-altitude',
  museplaza:'muse-plaza',servicetrees:'service-trees',servicebay:'service-bay',servicenorth:'service-north',
  northfront:'north-front',courtwall:'court-wall',museabove:'muse-above',
  uppergate:'north-gate',gateincised:'north-lintel',northlockers:'north-cabinets',
  lockerlane:'north-lockers',gatebooth:'north-booth',gatereturn:'north-grade',
  gatebank:'north-bank',gatestone:'north-tablet',gatezebra:'north-crossing',gateyard:'north-island',
  minervawing:'minerva-wing',minervabank:'minerva-bank',minervaoverlook:'minerva-overlook',
  mailcourts:'mail-courts',mailtennis:'mail-tennis',mailbasket:'mail-basket',
  collegering:'college-zebra',collegeplan:'college-plan',collegehatch:'college-circle',collegeeast:'college-board',
  diliabench:'dili-bench',diligentiaa:'dili-entrance',dilicolonnade:'dili-arcade',
  gatewalk:'dili-gate',gateinside:'dili-reverse',diliwire:'dili-wire',gatecurve:'dili-bend',
  dilimural:'dili-sail',diliarch:'dili-arch',diligatec:'dili-glass',
  signwindow:'sign-window',signsouth:'sign-south',signrome:'sign-rome',signroad:'sign-road',
  signlondon:'sign-london',diliaentry:'dili-a',diliblobby:'dili-b',diligentiac:'dili-c',
  dilibdoor:'dili-gable',dilistaircourt:'dili-steps',dilicafedoor:'dili-cafe',dilisunken:'dili-square',
  diliburger:'dili-mcd',dilipickup:'dili-orders',dilibar:'dili-high',dilipizza:'dili-pizza',
  dilidining:'dili-dining',dilirear:'dili-rear',diligentialg:'dili-hall',dilichairs:'dili-chairs',
  dilirack:'dili-pass',diliboard:'dili-corner',dilicolumn:'dili-pillar',dilislats:'dili-slats',diliarrow:'dili-tiles',dilileed:'dili-leed',
  diligentiatea:'gratia-shop',tealane:'gratia-lane',teapatio:'gratia-apron',
  teabar:'gratia-counter',teapickup:'gratia-pickup',teacourt:'gratia-terrace',
  teadisplay:'gratia-display',teagallery:'gratia-shelf',teaglass:'gratia-glass',
  teagarden:'gratia-angled',teacafe:'gratia-chairs',teareturn:'gratia-rear',
  teaplant:'gratia-canopy',teastart:'gratia-start',tearoof:'gratia-roof',
  teaprints:'gratia-window',teascroll:'gratia-scroll',tealights:'gratia-ceiling',teaposter:'gratia-screen',
  muse:'muse-entrance',museletters:'muse-letters',musebanner:'muse-banner',museplan:'muse-plan',
  upperball:'p-courts',basketball:'p-apartments',courtlights:'p-lights',hoops:'p-kindergarten',
  courttwo:'p-backboard',courtbank:'p-bank',pwest:'p-west',pentry:'p-signs',
  pgym:'p-gym',pmirror:'p-mirror',prun:'p-treadmill',pbar:'p-plates',
  pgymdoor:'p-glass',service:'p-arcade',atmdoor:'p-atm-door',atm:'p-atm',
  atmsquare:'p-atm-trees',lawson:'p-lawson',lawseat:'p-stools',lawcold:'p-cold',
  lawtill:'p-counter',lawhall:'p-tables',
  mcfront:'muse-c-foyer',mcupper:'muse-c-stairs',mcfoyer:'muse-c-corridor',mcbridge:'muse-c-bridge',
  mc207keys:'muse-open-piano',mc208piano:'muse-covered-piano',mc211:'muse-sofas',mcstudy:'muse-discussion',
  mc209:'muse-studio-a',mc209mirror:'muse-studio-mirror',mc210:'muse-studio-b',mc210shade:'muse-shade',mcdeck:'muse-c-deck',
  mbfront:'muse-b-foyer',mbplaza:'muse-north',mbdeck:'muse-terrace',mb212:'muse-meditation',mb213:'muse-seminar',
  mb214:'muse-breakfast-bar',mb216:'muse-stacks',mb218:'muse-pool',mbguest:'muse-guest',mb219:'muse-events',
  mb219mirror:'muse-mirror',mbstair:'muse-b-stairs',
  mafront:'muse-a-foyer',ma107:'muse-calligraphy',ma106:'muse-easels',ma110:'muse-cinema',
  ma113through:'muse-facing-doors',ma109:'muse-band',ma114locker:'muse-lockers',ma111:'muse-counselling',ma114:'muse-steps',
  muselawn:'muse-green',musecourt:'muse-court',musequeuebus:'muse-bus',dilistop:'dili-bus',
  diliblue:'dili-blue',diliheart:'dili-heart',
  museposts:'muse-boards',musecrest:'muse-stairs',musetop:'muse-top',musewest:'muse-west',
  tennisentry:'muse-tennis',tennisnet:'muse-net',tennisline:'muse-line',
  musefood:'muse-doors',muserice:'muse-rice',musechairs:'muse-red',musesweet:'muse-sweet',
  musequeue:'muse-queue',musebench:'muse-bench',musecase:'muse-case',museaisle:'muse-long',
  musehall:'muse-hall',muselane:'muse-lane',museinside:'muse-inside',musetable:'muse-table',
  wind:'wind-court',windhall:'wind-glass',nanyang:'wind-nanyang',windnoodle:'wind-noodles',
  windwok:'wind-wok',windbraise:'wind-braise',windsnack:'wind-snack',windphoto:'wind-photo',
  winddoors:'wind-entry',windcounter:'wind-queue',windcart:'wind-cart',windsink:'wind-sink',
  windbooth:'wind-booth',windreturn:'wind-return',windseats:'wind-seats',windprivate:'wind-private',
  windsecond:'wind-doors',windoven:'wind-oven',windpendant:'wind-lantern',windway:'wind-arrow',
  windslat:'wind-lights',windtile:'wind-terrazzo',windkitchen:'wind-kitchen',
  dilia101:'dili-a101',a101boards:'dili-a101-displays',dilia103:'dili-a103',dilia105:'dili-a105',
  dilia106:'dili-a106',dilia109:'dili-a109',dilia110:'dili-a110',
  dilib102:'dili-b102',b105cups:'dili-b105-cups',dilib106:'dili-b106',dilib108:'dili-b108',
  b203fold:'dili-b203-door',dilib207:'dili-b207',dilib213:'dili-b213',dilib216:'dili-b216',
  dilib221:'dili-b221',dilib223:'dili-b223',b226sun:'dili-b226-sun',
  dilib107:'dili-b107',dilib105:'dili-b105',dilib203:'dili-b203',dilib211:'dili-b211',dilibbridge:'dili-b-bridge',
  c202door:'dili-c202-door',c224door:'dili-c224-door',c215frames:'dili-c215',dilic214:'dili-c214',
  c203door:'dili-c203-door',c206door:'dili-c206-door',c224dolls:'dili-c224-dolls',
  dilic203:'dili-c203',dilic206:'dili-c206',dilicpod:'dili-c222',dilicview:'dili-c-bridge',
  minervasplit:'minerva-road',minervadoor:'minerva-b3',minervalift:'minerva-lift',
  minervawayout:'minerva-b1',minervajunction:'minerva-junction',minervasteps:'minerva-steps',
  minervatrees:'minerva-canopy',minervasecond:'minerva-zebra',parcelroad:'minerva-turn',
  parcelroof:'parcel-room',parcelmap:'parcel-map',minervatunnel:'minerva-drive',
  courtyard:'north-court',northstair:'north-flight',northcrest:'north-crest',inkscroll:'north-scroll',
  fifthdoor:'north-flats',duanmast:'duan-mast',courtseat:'north-bench',northmarket:'north-market',
  northshop:'north-store',northq:'north-q',qchair:'north-salon',laundry:'north-laundry',laundryway:'north-window',
  qinside:'inside-salon',qgallery:'salon-rail',qmarket:'salon-market',qstyling:'salon-seats',qpath:'salon-hall',
  washstreet:'wash-street',washdesk:'wash-desk',washphoto:'wash-angle',washposter:'wash-poster',washcorridor:'wash-corridor',washturn:'wash-turn',
  minervasculpture:'minerva-blue',northroof:'north-corner',pierlight:'north-pier',
  minervaart:'minerva-court',minervanorth:'minerva-north',minervadesk:'minerva-service',
  mmartcase:'minerva-artcase',mmartdoor:'minerva-artdoor',mmarttable:'minerva-arttable',
  mmgamecase:'minerva-gamecase',mmclock:'minerva-clock',mmquietdoor:'minerva-quietdoor',
  mmseals:'minerva-seals',mmdoors:'minerva-doors',mmartpass:'minerva-artpass',
  mmhealthlift:'minerva-healthlift',mmhealthhall:'minerva-healthhall',mmclinic:'minerva-clinic',
  mmrescue:'minerva-rescue',mmdesk:'minerva-desk',mmnebulizer:'minerva-nebulizer',
  mmgreen:'minerva-green',mmclinicout:'minerva-clinicout',minervahockey:'minerva-arcade',
  minervac103:'minerva-c103',minervac105:'minerva-c105',minervafold:'minerva-divider',
  minervac104:'minerva-c104',minervaacross:'minerva-opposite',minervacb105:'minerva-cb105',
  minervaband:'minerva-band',minervaretreat:'minerva-tatami',minervacg:'minerva-ink',
  minervabrush:'minerva-brush',minervabpods:'minerva-b',minervadance:'minerva-dance',
  minervabooks:'minerva-books',minervaag:'minerva-ag',minervalawn:'minerva-lawn',
  minervaclub:'minerva-pool',minervastudy:'minerva-study',minervasouth:'minerva-south',
  duanwest:'duan-west',duanstaff:'duan-stop',duanlane:'duan-path',duanleaf:'duan-leaf',duanarcade:'duan-orbit',
  duanarch:'duan-moon',duanball:'duan-court',duanmural:'duan-music',staffroad:'staff-bend',parkingdisplay:'staff-parking',
  dfwest:'duan-westgate',dfred:'duan-red',dfroll:'duan-screen',dfreading:'duan-reader',
  dfeast:'duan-eastgate',dfchair:'duan-seats',dfmaple:'duan-entry',dfcorner:'duan-corner',
  dfwindow:'duan-through',dflamp:'duan-lamp',dfletters:'duan-visitor',dfboard:'duan-board',
  dftv:'duan-lecture',dfbooks:'duan-books',dfmeeting:'duan-table',duana:'duan-welcome',
  duanvisitor:'duan-lounge',duanawait:'duan-wait',duanagates:'duan-gates',duanc:'duan-porch',
  duanccooler:'duan-machines',duancwait:'duan-tv',duancwalk:'duan-corridor',
  duanyellow:'duan-yellow',duana105:'duan-a105',duana103:'duan-a103',duanadesk:'duan-a',
  duanbar:'duan-bar',duanwindow:'duan-inside',duancook:'duan-hood',
  duanb211door:'duan-kitchen-door',duanc101keys:'duan-keys',duanc102rack:'duan-rack',
  duanc103seat:'duan-picnic',duanbstair:'duan-stair',dkwarm:'duan-room-warm',
  dkdoor:'duan-room-door',dkchair:'duan-room-chair',dkfridge:'duan-room-fridge',
  dkhood:'duan-room-hood',dkparty:'duan-room-party',dkwindows:'duan-room-windows',
  dkdining:'duan-room-dining',dkreturn:'duan-room-return',dkrow:'duan-room-row',
  dklight:'duan-room-light',dkclock:'duan-room-clock',dklook:'duan-room-look',
  dkgreen:'duan-room-green',dkcubby:'duan-room-cubby',dkpocket:'duan-room-pocket',
  dklane:'duan-room-lane',dkmonitor:'duan-room-monitor',dkentry:'duan-room-entry',
  dkcouch:'duan-room-couch',dkplant:'duan-room-plant',dktea:'duan-room-tea',
  duanb211:'duan-b211',duanclobby:'duan-c',duanc101:'duan-c101',duanc102:'duan-c102',
  duanc103:'duan-c103',duanc104window:'duan-c104',duantable:'duan-terrace',
  conference:'conference',siauditorium:'auditorium',siconcert:'concert',sifoyer:'ic-foyer',
  cx2front:'meeting-ii',cx2401:'meeting-401',cx2101:'meeting-101',cx2lobby:'meeting-lobby',
  sugarden:'sunken-garden',giftshop:'gift-shop',giftshelf:'gift-shelf',subway:'sandwiches',campuscard:'campus-card',
  arcade:'retail-walk',salon:'salon',theplace:'the-place',uchiyama:'uchiyama',bookring:'book-ring',bookcoffee:'book-coffee',
  southaxis:'south-axis',tafront:'teaching-a',tbfront:'teaching-b',tcfront:'teaching-c',tdfront:'teaching-d',
  mushigh:'music-bridge',musdeck:'music-channel',musicpond:'music-water',musleaf:'music-light',
  musfront:'music-dining',musvenue:'music-court',muslawn:'music-lawn',eighth:'eighth',
  eightread:'eighth-a202',eightpiano:'eighth-b202',eighthview:'eighth-front',eightgarden:'eighth-garden',
  qixian:'qi-xian',qixianroof:'qi-xian-roof',
  axiscross:'axis-center',axiseast:'axis-east',axiswest:'axis-west',basket:'axis-basket',
  basketfront:'axis-steps',axisflags:'axis-flags',adminlanding:'admin-under',admintea:'admin-pavilion',
  adminlookout:'admin-terrace',adminmosaic:'admin-wall',libraryroad:'axis-drive',librarybend:'admin-bend',
  libcorner:'axis-water',lawnwest:'axis-grass',muralsteps:'axis-mural',moonwalk:'axis-moon',
  columnverse:'axis-verse',flagwalk:'axis-gallery',lotus:'axis-lotus',pondportal:'axis-portal',
  axis:'axis',axisplan:'axis-plan',wood:'boardwalk',canopy:'music',north:'north',harmoniacourt:'harmonia',
  tea:'tea-house',acposter:'tea-film',acregister:'tea-register',acseat:'tea-seats',acwalk:'tea-exit',
  coffee:'symposium',syboards:'symposium-menu',sywall:'symposium-board',syseat:'symposium-seats',
  starbucks:'coffee-court',rawalk:'coffee-steps',espresso:'coffee-counter',racake:'coffee-case',
  ratable:'coffee-table',ramugs:'coffee-shelves',rareturn:'coffee-return',
  scsteps:'sc-stair',scflags:'sc-flag-walk',scinscription:'sc-pillars',scwindows:'sc-windows',
  scdrinks:'sc-drinks',sccasserole:'sc-claypot',youranjulin:'sc-serving-line',scroast:'sc-roast',
  scaisle:'sc-aisle',sctrays:'sc-dish-return',scservice:'sc-desk',scphotos:'sc-exhibit',
  studentlanding:'shx-landing',terrace:'shx-terrace',shxdoor:'shx-main-door',shxwest:'shx-outdoor',
  shxstalls:'shx-bays',shanghexuan:'shx-seats',shxparasol:'shx-shade',shxsky:'shx-well',
  libone:'library-entrance',libstair:'library-steps',helpdesk:'library-service',
  libbridge:'library-bridge',sunroom:'library-sunroom',libthree:'library-three',giftbooks:'library-gift',
  libstacks:'library-stacks',libfive:'library-five',libcomputer:'library-computers',
  canteen:'yyr-entry',shxside:'shx-entry',youranju:'dining',shxrice:'shx',studentsteps:'stairs'}
const jpeg=data=>Buffer.from(data.split(',')[1],'base64')

;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage()
    p.on('pageerror',console.error)
    await p.goto(root+'tools/render.html?people')
    await p.waitForFunction(()=>window.ready,undefined,{timeout:45000})
    const focus=(process.env.TOUR_SHEETS||'').split(/\s+/).filter(Boolean)
    const {ids,files}=await p.evaluate(async focus=>{
      const {views,order,positionFor,nearby}=await import('./src/views.js')
      const {thumbWidth:w,thumbHeight:h,sheets,thumbnails}=await import('./src/tour-sheets.js')
      if(new Set(order).size!==Object.keys(views).length)throw Error('Incomplete visitor directory')
      if(order.length!==thumbnails.size)throw Error('Missing or duplicate preview')
      for(const id of focus)if(!thumbnails.has(id))throw Error('Unknown preview '+id)
      const selected=focus.length?sheets.filter(s=>s.keys.some(id=>focus.includes(id))):sheets
      for(const sheet of selected){
        const canvas=document.createElement('canvas')
        canvas.width=w*sheet.cols
        canvas.height=h*sheet.rows
        sheet.ctx=canvas.getContext('2d')
        sheet.ctx.imageSmoothingQuality='high'
      }
      const canv=document.querySelector('canvas')
      window.grab=(id,large,debug)=>{
        const pose=positionFor(id,1.6)
        if(!pose.every(Number.isFinite)||!nearby(id).every(k=>views[k]))throw Error('Invalid camera '+id)
        window.pose(pose,large?1920:960,large?1200:600)
        const {sheet,x:col,y:row}=thumbnails.get(id)
        sheet.ctx.drawImage(canv,w*col,h*row,w,h)
        let full=large||debug?canv.toDataURL('image/jpeg',large?.934:.889):null
        const small=document.createElement('canvas')
        small.width=w;small.height=h
        small.getContext('2d').drawImage(sheet.ctx.canvas,-w*col,-h*row)
        const [x,y,z]=pose
        return {full,thumb:small.toDataURL('image/jpeg',.91),height:y-at(x,z)}
      }
      window.save=i=>selected[i].ctx.canvas.toDataURL('image/webp',.871)
      return {ids:focus.length?selected.flatMap(s=>s.keys):order,files:selected.map(s=>s.file)}
    },focus)
    if(scratch)fs.mkdirSync(scratch,{recursive:true})
    // Limit individual JPEG exports during local changes. Rebuild
    // each chapter sheet so offsets still match the visitor directory.
    const selected=new Set(process.argv.slice(4))
    const save=(key,raw)=>fs.writeFileSync(path.join(__dirname,'..','media',key),jpeg(raw))
    for(const id of ids){
      const {full:pic,thumb,height}=await p.evaluate(args=>window.grab(...args),[id,!!full[id],!!scratch])
      if(height<1.61)console.log('Close to ground',id,height.toFixed(3))
      if(jpgs[id]&&(!selected.size||selected.has(id)))save(jpgs[id]+'.jpg',thumb)
      if(full[id]&&(!selected.size||selected.has(id)))save(full[id]+'.jpg',pic)
      if(scratch)fs.writeFileSync(path.join(scratch,id+'.jpg'),jpeg(pic))
    }
    const dir=path.join(__dirname,'..','media','tour')
    fs.mkdirSync(dir,{recursive:true})
    for(const [i,file] of files.entries())save('tour/'+file,await p.evaluate(i=>window.save(i),i))
    console.log('Generated',ids.length,'views')
  }finally{await b.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
