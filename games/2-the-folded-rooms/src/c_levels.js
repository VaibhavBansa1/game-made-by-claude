/* ---------- the places ----------
   North is -z. F(x,z,width,depth,top) is a floor, Wl(x,z,w,d,y0,y1) a wall.
   way[] is the thread a player follows; everything else is off it on purpose. */
let ACT=[];                                       // everything alive or usable in this place
const put=(t,x,y,z,o={})=>{const a={t,p:V(x,y,z),up:o.up?V(...o.up):V(0,1,0),...o};a.up=o.up?V(...o.up):V(0,1,0);ACT.push(a);return a};
const foe=(t,x,y,z,tag,o)=>put('foe',x,y,z,{k:t,tag,...o});
const bits=(x,y,z,n,dx=0,dy=0,dz=0,up)=>put('bits',x,y,z,{n,d:[dx,dy,dz],...(up?{up}:{})});
const jars=(...a)=>a.forEach(([x,y,z,up])=>put('jar',x,y,z,up?{up}:{}));
// some rooms are not finished when they look finished
const WAVES={a2:[['watcher',5,6,-49.5],['crawler',-6,.9,-36],['crawler',6,.9,-36],['crawler',0,.9,-48]],a3:[['page',4,7.9,-133],['watcher',11,12.5,-140],['page',16,7.9,-133]],
  g1:[['crawler',28,14,-32],['anvil',28,14,-21],['watcher',34,21,-26],['crawler',40,14,-20]],g2:[['anvil',62,14,-26],['crawler',70,14,-31]],
  w2:[['anvil',12,30,-38],['crawler',18,30,-48],['crawler',20,30,-42],['watcher',20.5,35,-40]],w4:[['page',12,30,-98],['page',18,30,-98],['anvil',15,30,-108]]};
const RELIC={
  long:['Long thread','Your strike reaches much further.'],second:['Long breath','Gravity stays gone for twice as long.'],heavy:['Heavy landing','Landing after you turn gravity bursts everything near you.'],
  paper:['Paper cut','Folding the world cuts everything standing in line with you.'],mirror:['Mirror','Dashing through a bolt sends it back.'],clock:['Slow clock','Dodge at the last moment and time slows down.'],
  magnet:['Magnet','Shards come to you from far away.'],wound:['Open wound','Hit twice as hard with two threads or fewer.'],cup:['Warm cup','Every sixth thing you break mends one thread.'],
  echo:['Echo','Your third strike throws a wave.'],coat:['Glass coat','Hit harder, but every hit on you counts double.'],feather:['Feather','You drift much faster while gravity is gone.']};
const PLACES={
home:{name:'Home',c1:[.13,.40,.62],c2:[.72,.92,1],song:0,st:'mix',root:1,start:[0,0,7.5],yaw:0,say:'Someone lived here.',
  build(){const n=SV.pics.length;F(0,0,24,24,0,{st:'hex'});F(-15,9,5,5,1.2);F(15,10,5,6,2);F(16.5,-9.5,6,5,-1);F(-16,-11,5,5,.6);
    Wl(-6,11.8,9,.8,0,3.4,{min:.7});Wl(7.5,11.8,6,.8,0,2.4,{min:.7});Wl(-11.8,8,.8,6,0,3,{min:.7});Wl(11.8,8.5,.8,5,0,2.2,{min:.7});Wl(-7.5,-11.8,7,.8,0,4.2,{min:.7});Wl(7.5,-11.8,7,.8,0,3.2,{min:.7});
    put('door',0,0,-10.5,{to:'black',yaw:0});put('door',10.5,0,0,{to:'green',yaw:Math.PI/2,need:'black'});put('door',-10.5,0,0,{to:'white',yaw:-Math.PI/2,need:'green'});
    put('table',5.5,0,5.5);bits(-9,3.4,11.8,6,1.2,0,0);bits(15,2,9,3,0,.3,1.2);bits(16,-1,-9.5,3,1,0,0);bits(0,7,0,5,0,.9,0);put('lamp',-5.5,0,5.5,{i:0});
    const S=[[-8,0,9],[7,0,8.5],[8.5,0,-7.5],[-8.5,0,-7.5],[-4,0,-9.5],[4.2,0,-9.6],[-9.3,0,4],[9.3,0,4.2],[-15,1.2,9]];SV.pics.forEach((i,k)=>put('kept',...S[k%9],{i}));
    horizon(0,0,0,48,LOW?26:44,34)},
  way:[]},
black:{name:'Black',c1:[.17,.185,.21],c2:[.90,.95,1],song:4,st:'box',root:1,dark:1,start:[0,0,4],yaw:0,say:'Only what you touch can be seen.',end:[23,7.9,-247],
  build(){
    F(0,0,14,14,0);F(0,-17,14,14,0);F(0,-29,6,10,.9);F(0,-43,18,18,.9);F(0,-56.2,6,7.6,.9);F(0,-67,14,14,.9);
    Wl(5,3,3,3,0,2.6,{min:.8});Wl(-5.4,-21,2.6,4,0,4,{min:.8});Wl(-7,-49,3,3,.9,5.5,{min:.8});Wl(7.2,-37,2.4,2.4,.9,3.4,{min:.8});
    solid(0,6.4,-52.2,19,11,.5,{gate:'a2'});
    F(30,-26.6,6.4,9,0);put('chest',30,0,-28,{r:'second'});                      // seen early, reached later
    F(14,-102,14,14,.9);                                                             // fold north: the far floor is next to you
    F(-8,-111.7,6,5.4,2.65);F(34,-117,6,5.4,4.4);F(-14,-122.3,6,5.4,6.15);F(10,-134,16,18,7.9);
    F(-40,-147,8,8.2,7.9);put('chest',-40,7.9,-148,{r:'paper'});
    Wl(4,-141,3,2.5,7.9,12,{min:.8});
    F(23,-170,10,16,7.9);F(23,-190,6,24,7.9);Wl(23,-187,25,1.6,1,24);F(52,-188,4,20,7.9);
    F(23,-210,14,16,7.9);F(23,-236,30,30,7.9,{st:'hex'});
    for(const[a,b]of[[-13,-13],[13,-13],[-13,13],[13,13]])Wl(23+a,-236+b,2.4,2.4,7.9,7.9+RR(4,9),{min:.7});
    foe('crawler',0,0,-19,'a1');foe('crawler',-4,.9,-44,'a2');foe('crawler',4,.9,-46,'a2');foe('crawler',0,.9,-49,'a2');
    foe('crawler',14,.9,-105,'a4');foe('watcher',46,8.5,-119,'a5');foe('page',7,7.9,-137,'a3');foe('page',13,7.9,-139,'a3');foe('crawler',10,7.9,-140,'a3');foe('watcher',30,11,-174,'a6');foe('page',23,7.9,-198,'a7');
    put('altar',0,.9,-68,{gives:'fold'});
    // too high for any jump: only without gravity
    Wl(-13.5,-43,4,4,-2,6.7,{min:.8});put('chest',-13.5,6.7,-43,{r:'long'});bits(-10.4,2.4,-43,5,0,1.2,0);
    bits(0,1.2,-7,3,0,0,-1.3);bits(5,2.6,3,3,-.8,0,.8);bits(-5.4,4,-21,3,0,0,.9);bits(0,.9,-31,3,0,0,-1.2);bits(8,.9,-99,8,1.2,0,0);bits(-8,2.65,-111.7,2,0,0,1.5);bits(34,4.4,-117,2,0,0,1.5);bits(-14,6.15,-122.3,2,0,0,1.5);bits(4,12,-141,4,0,.6,0);bits(52,7.9,-192,7,0,0,2);bits(10,14,-134,6,1,0,0);bits(23,7.9,-219.5,3,0,.5,-.6);
    put('lamp',-4,0,3,{i:0});put('lamp',-4.5,.9,-62.5,{i:1});put('lamp',4.5,7.9,-127.5,{i:2});put('lamp',19,7.9,-206,{i:3});
    jars([5,0,-12],[4,0,-13],[-5,0,-13],[-7,.9,-38],[-7.4,.9,-39.2],[5,.9,-72],[19,.9,-98],[18,.9,-97],[16,7.9,-128],[17,7.9,-129.5],[26,7.9,-165],[27,7.9,-206],[28,7.9,-207.5],[28,7.9,-213]);
    put('pic',-3,.9,-71.6,{i:0,ax:[1,0,0]});put('pic',12,7.9,-142,{i:7,ax:[0,0,1]});put('pic',52,7.9,-196,{i:3,ax:[0,0,1]});
    put('boss',23,7.9,-236,{k:'crease',name:'The one who has no sides',gives:'echo'});
    horizon(20,0,-115,85,LOW?30:54,44)},
  way:[[0,0,-14,'Jump to the next floor'],[0,.9,-30,'Climb the step'],[0,.9,-43,'Break everything to open the way',{gate:'a2'}],[0,.9,-56,'The way is open'],[0,.9,-67,'Take the light',{abil:'fold',r:4}],
    [14,.9,-102,'Fold, and the far floor is beside you',{fold:[0,0,-1],r:9}],[10,7.9,-130,'Fold, and climb the steps',{fold:[1,0,0]}],[23,7.9,-168,'Fold, and walk to the next floor',{fold:[0,0,-1],r:6}],[23,7.9,-198,'Fold, and walk past the wall',{fold:[1,0,0]}],[23,7.9,-210,'Go on'],[23,7.9,-236,'Someone is waiting']],
  tips:[['jump',[0,0,-5],4,'Space','Jump','Jump the gap'],['jump2',[0,0,-22],6,'Space','Jump','Jump, then jump again in the air'],['free',[-9,.9,-43],6,'Hold Space','Hold Jump','Gravity goes away. Keep holding to rise'],['strike',[0,0,-18],9,'J','Strike','Strike'],['dash',[0,.9,-42],9,'Shift','Dash','Dash out of the amber'],
    ['fold1',[0,.9,-70],9,'E','Fold','Face the far floor and fold','fold'],['fold2',[14,.9,-103],9,'E','Fold','Look sideways and fold','fold'],['page',[10,7.9,-134],11,'E','Fold','Paper can only be cut when it is flat','fold']]},
green:{name:'Green',c1:[.02,.42,.20],c2:[.50,1,.62],song:1,st:'mix',grow:1,start:[0,0,5],yaw:0,say:'Down is a decision.',end:[119,8,-26],
  build(){
    F(0,0,16,16,0,{h:3});Wl(0,-32,20,6,-6,26);solid(0,46,-18,16,4,32);solid(24.2,46,-26,32,4,16);
    F(34,-26,20,20,14,{h:3});Wl(34,-37.6,20,3,11,26);Wl(34,-14.6,20,3,11,22);
    F(50,-26,12,6,14,{h:3});solid(44.6,17.4,-26,.5,7,6.4,{gate:'g1'});solid(45,19,-32.7,1.8,16,6.9);solid(45,19,-19.3,1.8,16,6.9);solid(45,24,-26,1.8,6,6.4);
    // the hollow cube
    F(66,-26,24,24,14,{h:3});solid(74,35.5,-26,40,3,24);
    solid(55,24.4,-33.6,2,20.6,8.8);solid(55,24.4,-18.4,2,20.6,8.8);solid(55,26.8,-26,2,15.6,6.4);
    Wl(66,-37.2,20,2,14,34);Wl(66,-14.8,20,2,14,34);
    solid(77,24,-33.6,2,20,8.8);solid(77,24,-18.4,2,20,8.8);solid(77,21,-26,2,14,6.4);solid(77,31,-26,.5,6,6.4,{gate:'seeds'});
    F(89,-26,12,12,8,{h:3});F(101,-26,12.4,6,8,{h:3});
    // the room of the boss: six floors
    F(120,-26,30,30,8,{h:3});solid(120,35.5,-26,30,3,30);Wl(120,-40.4,26.4,2.6,8,34);Wl(120,-11.6,26.4,2.6,8,34);solid(134.4,21,-26,2.6,26,26.4);
    solid(106,21,-34.6,2.6,26,11);solid(106,21,-17.4,2.6,26,11);solid(106,24,-26,2.6,20,6.4);solid(106,11,-26,.5,6,6.4,{gate:'bossin',open:1});
    // off the path
    solid(40,6,4,3,16,12);put('chest',38.5,6,5,{r:'heavy',up:[-1,0,0]});solid(-22,6,4,3,16,12);F(-15.6,4,11,10,-.4);
    put('pic',-20.5,8,2,{i:4,ax:[0,0,1],up:[1,0,0]});put('chest',56,28,-19,{r:'magnet',up:[1,0,0]});put('pic',70,14,-21,{i:11,ax:[1,0,0]});put('pic',93,8,-22.5,{i:6,ax:[1,0,0]});
    put('altar',0,0,-1,{gives:'grav'});bits(0,6,-29,6,0,2.4,0,[0,0,1]);bits(2,44,-26,8,3,0,0,[0,-1,0]);bits(34,20,-26,6,0,1.6,0);bits(66,20,-26,8,0,1.4,0);bits(80,34,-26,4,2,0,0,[0,-1,0]);bits(89,14,-26,6,0,2,0);bits(38.5,2,4,4,0,0,1.5,[-1,0,0]);put('lamp',5,0,4,{i:0});put('lamp',27,14,-19,{i:1});put('lamp',86,8,-30,{i:2});
    foe('crawler',0,14,-28.9,'g0',{up:[0,0,1]});foe('crawler',28,14,-30,'g1');foe('crawler',38,14,-33,'g1');foe('anvil',38,14,-26,'g1');
    foe('watcher',66,19.4,-28,'g2');foe('crawler',66,24,-36,'g2',{up:[0,0,1]});foe('crawler',70,34,-26,'g2',{up:[0,-1,0]});foe('anvil',84,34,-26,'g3',{up:[0,-1,0]});
    put('seed',66,26,-35.7,{tag:'seeds',up:[0,0,1]});put('seed',61,23,-16.2,{tag:'seeds',up:[0,0,-1]});put('seed',71,33.6,-31,{tag:'seeds',up:[0,-1,0]});
    jars([-5,0,5],[-6,0,4],[-5,18,-28.8,[0,0,1]],[5,22,-28.8,[0,0,1]],[6,44,-22,[0,-1,0]],[42,14,-18],[41,14,-17],[59,14,-33],[72,14,-33],[60,34,-20,[0,-1,0]],[93,8,-30],[92,8,-31]);
    put('boss',122,8,-26,{k:'weight',name:'The weight',gives:'feather'});
    horizon(60,16,-20,105,LOW?26:46,50)},
  way:[[0,0,-1,'Take the light',{abil:'grav',r:4}],[0,18,-29,'Turn the far wall into your floor',{grav:[0,0,-1],r:6}],[4,44,-26,'Now walk up, and turn to the ceiling',{grav:[0,1,0],r:9}],[33,14,-26,'Jump, turn gravity in the air, and drop'],[36,14,-26,'Break everything to open the way',{gate:'g1'}],
    [52,14,-26,'The way is open'],[66,14,-26,'Break the three seeds on the walls',{gate:'seeds'}],[80,34,-26,'Leave through the hole by the ceiling'],[89,8,-26,'Jump, turn gravity in the air, and drop'],[104,8,-26,'Go on'],[120,8,-26,'Something heavy is waiting']],
  tips:[['grav1',[0,0,-6],8,'Q','Gravity','Face the wall and turn gravity','grav'],['grav2',[0,20,-28],12,'Q','Gravity','Face the ceiling and turn again','grav'],['flip',[28,44,-26],18,'Space','Jump','Jump, then turn gravity in the air','grav','flip'],
    ['throw',[34,14,-26],10,'Q','Gravity','Throw them at a wall','grav'],['seeds',[66,14,-26],14,'J','Strike','Break the three seeds on the walls','grav','seeds']]},
white:{name:'White',c1:[.40,.44,.50],c2:[.80,.84,.90],song:5,st:'mix',root:1,paper:1,start:[0,0,5],yaw:0,say:'Someone turned the dark inside out.',end:[15,30,-168],
  build(){
    F(0,0,16,16,0);F(0,-18,12,14,0);Wl(0,-50,12,4,-4,24);solid(14.4,60,-50,16,20,4);F(15,-42,18,20,30);
    F(15,-58,6,12.4,30);solid(15,35.4,-52.4,18.4,11,.5,{gate:'w2'});F(15,-72,14,16,30);
    solid(15,52,-72,14,3,16,{root:0});solid(-12,52,-84,8,3,8.4,{root:0});solid(42,52,-92,8,3,8.4,{root:0});solid(15,52,-104,14,3,16.4,{root:0});
    F(15,-104,14,16,30);F(15,-126,3,28.4,30);F(15,-156,34,32,30,{st:'hex'});Wl(15,-174,34,4,28,58);solid(-4,43,-156,4,30,32);solid(34,43,-156,4,30,32);
    F(-23.5,-18,7,13.6,0);put('chest',-24,0,-18,{r:'clock'});F(-15.5,-26.6,4,3.4,0);
    solid(-22,52,-115.5,7,3,6.6,{root:0});put('chest',-22,50.5,-115.5,{r:'mirror',up:[0,-1,0]});
    Wl(5,2,2.6,2.6,0,5,{min:.7});Wl(-5.6,-3,2,3,0,3,{min:.7});
    foe('crawler',-2,0,-16,'w1');foe('page',3,0,-20,'w1');foe('watcher',3.5,5,-22,'w1');foe('anvil',18,30,-44,'w2');foe('page',10,30,-48,'w2');foe('page',20,30,-36,'w2');foe('watcher',9.5,35,-44,'w2');
    foe('page',42,50.5,-92,'w3',{up:[0,-1,0]});foe('crawler',12,30,-106,'w4');foe('crawler',18,30,-108,'w4');foe('anvil',15,30,-102,'w4');
    put('lamp',-5,0,4,{i:0});put('lamp',9,30,-35,{i:1});put('lamp',10,30,-68,{i:2});put('lamp',10,30,-99,{i:3});
    jars([5,0,-13],[-5,0,-22],[-4,8,-47.9,[0,0,1]],[4,20,-47.9,[0,0,1]],[22,30,-34],[23,30,-35.4],[20,30,-77],[19,50.5,-66,[0,-1,0]],[20,30,-98],[21,30,-99.5],[9.5,30,-110]);
    put('pic',18,30,-73,{i:5,ax:[1,0,0]});put('pic',3,18,-48,{i:9,ax:[0,1,0],up:[0,0,1]});put('pic',12,30,-108,{i:1,ax:[0,0,1]});
    put('boss',15,30,-162,{k:'you',name:'You'});bits(0,1.2,-9.5,3,0,0,-1.2);bits(5,5,2,3,0,.6,0);bits(0,6,-48,6,0,2.4,0,[0,0,1]);bits(14,54,-48,5,0,2.6,0,[0,0,1]);bits(15,42,-72,7,0,1.2,0);bits(-12,50.5,-84,4,0,0,-1.6,[0,-1,0]);bits(42,50.5,-92,4,0,0,-1.6,[0,-1,0]);bits(15,30,-116,10,0,0,-2.2);
    horizon(10,20,-80,95,LOW?26:46,40)},
  way:[[0,0,-18,'Jump to the next floor'],[1,14,-48,'Turn the far wall into your floor',{grav:[0,0,-1],r:14}],[12,58,-48,'Fold, and step across to the next wall',{fold:[0,1,0],r:12}],[15,30,-42,'Turn down again',{grav:[0,-1,0]}],[15,30,-43,'Break everything to open the way',{gate:'w2'}],[15,30,-58,'The way is open'],[15,30,-72,'Go on'],
    [15,50.5,-74,'Jump, turn gravity in the air, and reach the ceiling'],[15,50.5,-104,'Fold, and cross the ceilings',{fold:[1,0,0]}],[15,30,-104,'Jump, turn gravity in the air, and drop'],[15,30,-126,'Go on'],[15,30,-150,'Someone is waiting']],
  tips:[['wfold',[0,14,-48],14,'E','Fold','Fold while you stand on the wall','fold','fold3'],['cfold',[15,50,-74],10,'E','Fold','Fold sideways, upside down','fold','fold4']]}};
