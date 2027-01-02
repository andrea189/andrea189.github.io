/* Fondo animado de Ann Machine.
   Un solo lienzo fijo detrás de toda la página. En .hero corre el bucle completo; al bajar,
   cada bloque con data-s lleva la animación a ese segundo, y cada .pausa muestra su palabra (data-p).
   Dibuja en WebGL (sin video): célula > división > mitad máquina > anillo > estrella.
   Para cambiar las palabras: GUION. Si falta una letra, agregarla en GLIFOS. */
(() => {
const hero = document.querySelector('.hero');
if (!hero) return;

// ---- Guion: [palabra, aparece, desaparece] en segundos ----
const T = 32;
const GUION = [['LOGO', -4, 3.9], ['VIDA', 6, 10.4], ['ESTÉTICA', 11.8, 15.4], ['CYBORG', 16.9, 20.2], ['MINIMAL', 21.7, 25.3], ['LOGO', 28, T + 3.9]];

// ---- Flúor: solo aparece en el glitch, en los píxeles de la máquina y cuando se arman las palabras ----
const FLUOR = ['#d0ff00', '#ff2bf0', '#00ffe5', '#1a30ff'];   // lima, fucsia magenta (con tanto azul como rojo, para que no se lea rojo), cian y azul rey (va en bloques dobles)
const BRILLO = .6;                                   // resplandor de neón alrededor de cada píxel
const CANTIDAD = .28;                                // parte de los bloques del glitch que se pinta

// ---- Estrella (puntos del trazo original) y logotipos ----
const ESTRELLA = [302.0,111.1,302.0,120.4,302.2,130.4,302.7,140.9,303.8,162.7,304.3,173.5,304.7,184.1,304.8,194.2,304.5,203.7,303.8,212.4,302.6,220.1,300.8,226.6,298.3,231.7,295.0,235.2,291.3,236.9,287.0,237.5,282.0,236.9,276.6,235.4,270.7,233.1,264.5,230.2,258.0,226.7,251.3,222.8,244.6,218.7,231.2,210.3,224.6,206.3,218.4,202.6,212.4,199.3,206.5,196.2,200.6,193.0,194.7,189.7,188.8,186.3,183.0,182.9,177.1,179.3,171.3,175.8,165.5,172.2,159.8,168.6,154.1,165.0,148.5,161.4,132.1,150.9,127.2,147.7,122.3,144.4,117.4,141.0,112.4,137.6,107.4,134.1,93.1,123.9,88.6,120.8,84.3,117.8,80.2,115.1,76.5,112.6,73.0,110.5,69.9,108.7,64.1,105.4,61.1,103.8,57.5,102.8,53.3,103.6,50.0,105.5,47.9,107.4,46.4,110.0,47.5,113.9,49.3,117.0,50.5,120.1,51.4,123.2,52.6,126.1,55.9,131.2,59.0,135.2,62.9,139.8,67.4,144.9,72.4,150.4,77.9,156.2,83.7,162.4,95.9,175.2,102.1,181.8,108.3,188.3,114.3,194.8,120.1,201.2,125.5,207.4,142.9,227.4,148.8,234.2,154.8,241.1,160.7,248.1,166.6,255.1,172.5,262.1,178.4,269.2,184.1,276.3,189.8,283.4,195.4,290.6,200.8,297.8,206.1,304.9,211.2,311.7,216.7,318.5,222.4,325.1,234.0,338.5,239.7,345.2,245.1,352.0,250.3,358.9,255.0,365.8,259.1,372.9,262.7,380.2,265.4,387.6,267.3,395.3,268.2,403.2,267.9,413.3,266.1,423.7,262.9,434.6,258.6,445.7,253.2,457.1,247.1,468.6,240.3,480.4,233.1,492.2,225.5,504.0,210.2,527.7,202.8,539.3,195.8,550.8,189.4,562.1,183.2,573.4,176.8,584.8,170.4,596.2,163.9,607.6,157.3,619.0,150.6,630.3,143.9,641.6,137.2,652.8,130.4,663.9,123.6,675.0,116.8,685.9,110.0,696.6,103.2,707.2,96.4,717.7,90.0,727.4,83.1,737.5,75.9,747.9,68.4,758.3,60.9,768.7,53.4,779.0,32.3,807.9,26.1,816.5,20.5,824.3,15.6,831.2,11.6,837.1,8.5,841.9,5.3,846.7,3.5,849.6,2.4,853.3,2.5,858.2,3.5,862.0,5.2,864.4,7.9,865.7,11.9,865.9,15.7,864.8,24.1,860.3,29.8,857.1,36.9,852.6,45.3,847.2,54.8,840.9,65.2,833.9,76.4,826.3,113.0,801.3,125.6,792.7,138.2,784.2,150.6,775.9,162.7,768.0,174.1,760.6,186.0,753.0,222.1,729.8,234.3,722.0,246.6,714.2,258.9,706.5,271.3,698.8,283.7,691.2,296.2,683.7,308.8,676.3,321.3,669.1,333.9,662.1,346.6,655.3,359.3,648.3,372.2,640.9,385.1,633.1,398.1,625.1,411.2,617.2,424.4,609.4,437.6,602.0,450.7,595.1,463.9,588.8,477.0,583.4,490.0,579.0,503.0,575.7,515.8,573.7,528.6,573.2,540.8,574.3,553.0,576.8,565.0,580.5,577.0,585.3,589.0,591.1,600.9,597.7,612.8,604.8,624.6,612.4,636.5,620.3,648.4,628.3,660.2,636.3,672.1,644.1,684.1,651.5,696.1,658.4,708.6,665.2,721.2,672.2,733.9,679.2,746.7,686.3,759.5,693.5,772.3,700.8,785.1,708.1,797.8,715.5,810.4,722.9,822.9,730.4,835.3,738.0,847.4,745.5,859.4,753.2,871.1,760.9,881.9,768.2,893.2,776.1,904.7,784.5,916.3,793.1,928.0,801.9,939.4,810.7,950.6,819.3,980.9,842.9,989.5,849.5,997.1,855.2,1003.5,860.0,1008.7,863.5,1013.6,866.9,1016.5,868.8,1019.6,870.0,1023.0,870.9,1027.5,871.7,1032.0,872.0,1036.0,871.6,1038.8,870.0,1040.2,867.2,1040.7,863.3,1040.5,858.9,1039.8,854.5,1038.7,850.6,1037.3,847.3,1035.3,844.2,1029.4,836.8,1023.1,829.1,1016.6,821.8,1008.9,813.5,1000.0,804.1,990.3,794.0,957.3,759.8,945.7,747.7,934.0,735.4,922.4,723.1,911.2,710.8,900.4,698.8,890.3,687.2,879.9,674.9,869.5,662.5,859.0,649.8,848.5,637.0,838.0,624.0,827.5,610.9,817.1,597.7,806.8,584.4,796.5,571.0,786.3,557.6,776.3,544.1,766.3,530.6,756.5,517.1,746.9,503.7,737.2,490.4,726.6,476.9,715.4,463.2,692.4,435.5,681.0,421.5,670.1,407.6,659.9,393.8,650.5,380.1,642.4,366.6,635.7,353.4,630.6,340.4,627.5,327.9,626.5,315.8,627.5,306.3,629.9,297.1,633.6,288.0,638.4,279.2,644.2,270.6,650.8,262.0,657.9,253.6,665.5,245.3,673.4,237.0,681.3,228.7,689.2,220.4,696.8,212.1,704.0,203.7,710.6,195.2,730.1,168.4,736.6,159.4,743.3,150.4,749.9,141.4,756.6,132.4,763.3,123.5,770.1,114.7,776.8,106.0,783.6,97.5,790.4,89.2,797.2,81.0,804.0,73.1,810.5,65.9,817.3,58.6,824.4,51.3,831.8,44.0,839.1,36.8,846.5,29.6,853.8,22.7,867.5,9.7,873.8,3.6,879.6,-2.0,884.7,-7.2,889.1,-11.8,892.7,-15.9,897.7,-21.8,899.9,-24.7,901.5,-27.5,902.7,-30.5,903.4,-34.2,903.3,-39.0,902.3,-42.3,899.9,-45.2,897.0,-47.0,893.6,-48.4,890.2,-49.2,886.2,-49.3,882.7,-48.5,879.9,-47.2,873.9,-43.9,869.0,-41.0,863.2,-37.0,856.6,-32.2,849.2,-26.7,841.2,-20.5,832.6,-13.9,814.4,0.4,804.9,7.9,795.2,15.3,785.6,22.6,776.0,29.7,766.6,36.4,757.4,42.7,747.5,49.3,737.4,55.8,727.1,62.3,716.7,68.8,706.2,75.3,695.5,81.7,684.8,88.1,674.0,94.5,663.2,100.8,652.4,107.0,641.6,113.1,630.9,119.2,620.2,125.2,609.5,131.2,599.1,137.3,588.3,144.3,577.3,151.8,566.2,159.6,555.0,167.4,543.8,175.2,532.8,182.6,521.9,189.4,511.3,195.4,501.1,200.4,491.4,204.1,482.2,206.3,473.6,206.7,465.8,205.3,459.8,202.4,454.2,198.2,449.1,192.7,444.3,186.1,439.9,178.7,435.7,170.5,431.8,161.7,428.0,152.5,424.3,143.0,420.6,133.4,417.0,123.8,413.3,114.5,409.5,105.5,405.5,97.1,401.3,88.5,397.0,79.7,392.8,70.7,388.6,61.7,384.4,52.5,380.3,43.4,376.2,34.2,372.2,25.0,368.2,15.8,364.3,6.7,345.8,-36.4,342.4,-44.4,338.9,-52.5,332.0,-69.0,325.4,-85.1,311.2,-119.7,307.1,-129.4,305.9,-132.5,303.7,-139.2,302.6,-142.4,300.5,-145.2,297.4,-146.5,293.5,-146.0,290.6,-144.7,287.8,-142.6,285.7,-140.0,284.9,-135.9,286.4,-128.3,287.6,-119.4,288.4,-113.9,289.3,-107.8,292.5,-85.7,293.6,-77.5,294.8,-69.1,296.0,-60.4,297.1,-51.7,298.1,-43.0,299.0,-34.4,299.8,-25.9,300.4,-17.8,301.0,-9.0,301.4,-0.0,301.8,9.0,302.1,18.2,302.4,27.4,302.5,36.7,302.6,46.0,302.7,55.4,302.6,64.7,302.6,74.1,302.5,83.4,302.4,92.7,302.2,101.9];
const LOGO = {w: 6432.46, h: 616, d: "M0 608.00L247.34 0.00L292.66 0.00L540 608.00L492.50 608.00L270 61.06L47.50 608.00ZM1139.77 608.00L1095.77 608.00L1095.77 101.54L730.57 608.00L699.77 608.00L699.77 8.00L743.77 8.00L743.77 514.46L1108.97 8.00L1139.77 8.00ZM1401.77 8.00L1432.57 8.00L1797.77 514.46L1797.77 8.00L1841.77 8.00L1841.77 608.00L1810.97 608.00L1445.77 101.54L1445.77 608.00L1401.77 608.00ZM2361.77 8.00L2394.77 8.00L2641.77 400.74L2888.77 8.00L2921.77 8.00L2921.77 608.00L2877.77 608.00L2877.77 108.14L2655.85 461.00L2627.69 461.00L2405.77 108.14L2405.77 608.00L2361.77 608.00ZM3081.54 608.00L3328.88 0.00L3374.20 0.00L3621.54 608.00L3574.04 608.00L3351.54 61.06L3129.04 608.00ZM4264.59 101.91A308 308 0 1 0 4264.59 514.09L4232.87 485.53A265.32 265.32 0 1 1 4232.87 130.47ZM4422.46 8.00L4466.46 8.00L4466.46 288.20L4808.46 288.20L4808.46 8.00L4852.46 8.00L4852.46 608.00L4808.46 608.00L4808.46 327.80L4466.46 327.80L4466.46 608.00L4422.46 608.00ZM5114.46 8.00L5158.46 8.00L5158.46 608.00L5114.46 608.00ZM5420.46 8.00L5451.26 8.00L5816.46 514.46L5816.46 8.00L5860.46 8.00L5860.46 608.00L5829.66 608.00L5464.46 101.54L5464.46 608.00L5420.46 608.00ZM6122.46 8.00L6432.46 8.00L6432.46 47.60L6166.46 47.60L6166.46 568.40L6432.46 568.40L6432.46 608.00L6122.46 608.00Z"};
const LOGO2 = {w: 2619, h: 1440, d: "M4 872.00L368 0.00L404 0.00L768 872.00L732.78 872.00L386 41.25L39.22 872.00ZM1665 872.00L1630.50 872.00L1630.50 72.02L1021 872.00L998 872.00L998 0.00L1032.50 0.00L1032.50 799.98L1642 0.00L1665 0.00ZM1944 0.00L1967 0.00L2576.50 799.98L2576.50 0.00L2611 0.00L2611 872.00L2588 872.00L1978.50 72.02L1978.50 872.00L1944 872.00ZM1 1021.00L23.50 1021.00L201 1293.65L378.50 1021.00L401 1021.00L401 1430.00L371 1430.00L371 1087.51L210.60 1333.88L191.40 1333.88L31 1087.51L31 1430.00L1 1430.00ZM464 1430.00L634 1021.00L670 1021.00L840 1430.00L805.35 1430.00L652 1061.07L498.65 1430.00ZM1235.75 1085.76A213 213 0 1 0 1247.32 1350.70L1221.43 1331.89A181 181 0 1 1 1211.60 1106.75ZM1325 1021.00L1355.50 1021.00L1355.50 1212.50L1612.50 1212.50L1612.50 1021.00L1643 1021.00L1643 1430.00L1612.50 1430.00L1612.50 1238.50L1355.50 1238.50L1355.50 1430.00L1325 1430.00ZM1765 1021.00L1795 1021.00L1795 1430.00L1765 1430.00ZM1913 1021.00L1935 1021.00L2199.50 1365.86L2199.50 1021.00L2231 1021.00L2231 1430.00L2209 1430.00L1944.50 1085.14L1944.50 1430.00L1913 1430.00ZM2353 1021.00L2606 1021.00L2606 1049.00L2383 1049.00L2383 1402.00L2619 1402.00L2619 1430.00L2353 1430.00Z"};

// ---- Alfabeto con la geometría del logotipo: alto 608, trazo 44 ----
// f: relleno (letras del logo), s: trazo (letras nuevas)
const A = 'M0 608L247.34 0L292.66 0L540 608L492.5 608L270 61.06L47.5 608Z';
const E = 'M0 8L310 8L310 47.6L44 47.6L44 568.4L310 568.4L310 608L0 608Z';
const GLIFOS = {
  A: {w: 540, f: A}, V: {w: 540, f: A, v: 1}, E: {w: 310, f: E}, 'É': {w: 310, f: E, s: 'M115 -58L225 -150'},
  I: {w: 44, f: 'M0 8L44 8L44 608L0 608Z'},
  N: {w: 440, f: 'M0 8L30.8 8L396 514.46L396 8L440 8L440 608L409.2 608L44 101.54L44 608L0 608Z'},
  M: {w: 560, f: 'M0 8L33 8L280 400.74L527 8L560 8L560 608L516 608L516 108.14L290 467L270 467L44 108.14L44 608L0 608Z'},
  C: {w: 537, s: 'M515.7 116.2A286.6 286.6 0 1 0 515.7 499.8'},
  G: {w: 595, s: 'M515.7 116.2A286.6 286.6 0 1 0 573 330L573 322L340 322'},
  O: {w: 617, s: 'M595 308A286.6 286.6 0 1 1 21.8 308A286.6 286.6 0 1 1 595 308Z'},
  D: {w: 500, s: 'M22 30L200 30A278 278 0 0 1 200 586L22 586Z'},
  B: {w: 420, s: 'M22 30L230 30A132 132 0 0 1 230 294L22 294M230 294L252 294A146 146 0 0 1 252 586L22 586L22 30'},
  R: {w: 410, s: 'M22 608L22 30L238 30A144 144 0 0 1 238 318L22 318M238 318L386 608'},
  L: {w: 310, f: 'M0 8L44 8L44 568.4L310 568.4L310 608L0 608Z'},
  T: {w: 440, f: 'M0 8L440 8L440 47.6L242 47.6L242 608L198 608L198 47.6L0 47.6Z'},
  Y: {w: 480, s: 'M18 8L240 322L462 8M240 322L240 608'},
  S: {w: 400, s: 'M362 112C326 58 272 28 206 28C110 28 46 84 46 160C46 242 112 272 204 300C304 330 378 364 378 450C378 532 306 588 206 588C122 588 58 550 22 486'}
};

const cv = document.createElement('canvas');
const gl = cv.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'low-power'});
if (!gl) return;
cv.setAttribute('aria-hidden', 'true');
cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;z-index:-1;display:block;pointer-events:none';

const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
// Sin enteros, return múltiples, continue ni flu[variable]: en Intel + Windows (D3D11) eso pintaba de rojo toda la pantalla.
// Todo el glitch se decide con máscaras de 0 a 1.
const FS = `#version 300 es
precision highp float;
uniform vec2 R;uniform float px,t,zoom,mitad,anillo,estrella,lleno,glitch,ver,osc,calma,cant,brillo;uniform vec3 flu[4];
uniform vec3 C[8];uniform vec3 P;uniform vec2 foco,centro;
uniform sampler2D txt,sdf;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.2;}
vec3 fluor(vec2 i){float a=.55*vn(i*.21)+.45*h1(i+4.7);return mix(mix(flu[0],flu[1],step(.42,a)),flu[2],step(.6,a));}
float azarB(vec2 b){return .45*h1(b+floor(t*3.)*3.)+.55*vn(b*.33+floor(t*3.)*5.);}
float rey(vec2 b){vec2 g=floor(b/2.);return step(.925,h1(g*1.3+floor(t*3.)*2.))*step(azarB(g*2.),glitch*.62);}
float comun(vec2 b){return step(azarB(b),glitch*.52)*step(1.-cant,h1(b*1.7+floor(t*3.)));}
vec3 fondo(vec2 c){vec2 u=c/R;float k=length((u-vec2(.3,.42))/vec2(.6,.7));
vec3 a=vec3(.663,.667,.671),b=vec3(.482,.486,.494),d=vec3(.318,.322,.329);
return k<.55?mix(a,b,k/.55):mix(b,d,min((k-.55)/.45,1.));}
float dEstrella(vec2 q){vec2 u=(q-P.xy)/P.z+.5;vec2 c=clamp(u,.01,.99);
return (texture(sdf,c).r+length(u-c))*P.z;}
float escena(vec2 q){
q=(q-foco)/zoom+foco;
vec3 K=C[0];float w=1.6*px/zoom,d=1e3,dmin=1e3,L=0.,nuc=0.;int k=0;
vec2 qq=q+(vec2(fb(q*3.+t*.07),fb(q*3.+31.-t*.06))-.5)*.075*(1.-anillo*.98);
for(int i=0;i<8;i++){float e=length(qq-C[i].xy)-C[i].z;if(e<dmin){dmin=e;k=i;K=C[i];}
float s=clamp(.5+.5*(d-e)/.035,0.,1.);d=mix(d,e,s)-.035*s*(1.-s);}
float m=1e3;
for(int j=0;j<8;j++){if(j==k)continue;vec2 v=C[j].xy-K.xy;float l=length(v);
if(l<.012)continue;vec2 a=qq-C[j].xy,b=qq-K.xy;
float z=(dot(a,a)-C[j].z*C[j].z-dot(b,b)+K.z*K.z)/(2.*l);
float s=smoothstep(.012,.2,l);m=min(m,abs(z)+(1.-s)*.2);}
float ds=dEstrella(q+(vec2(fb(q*6.+t*.1),fb(q*6.+9.))-.5)*.03*(1.-lleno)*estrella);
float f=mix(d,ds,estrella),in_=smoothstep(w,-w,f),vivo=(1.-anillo)*(1.-lleno);
m=mix(m,1e3,smoothstep(0.,.5,estrella));
float g=fb(qq*26.+K.xy*9.)-.5;
float n=length(qq-K.xy)/max(K.z,.01);
nuc=exp(-n*n*9.)*(.55+1.3*fb(qq*44.))*(1.-estrella);
L-=in_*vivo*(.045+.09*exp(f/.045)+g*.055+nuc*.2);
L-=in_*vivo*.11*exp(-m/.018);
float a=f/(w*1.5),b=m/(w*1.2);
L-=vivo*(.30*exp(-a*a)+in_*.24*exp(-b*b));
float e=(f-4.*px)/(4.*px),c=(m-4.*px)/(3.*px);
L+=vivo*(.13*exp(-e*e)+in_*.07*exp(-c*c));
L+=anillo*(1.-lleno)*.5*exp(-a*a*.9);
return L;}
float letra(vec2 c){return texture(txt,vec2(c.x,c.y)/R).a;}
void main(){
vec2 c=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(c-centro*R)/R.y;
vec3 col=fondo(c);float u=px*R.y;
float B=26.*u;vec2 bi=floor(c/B);
float azar=.45*h1(bi+floor(t*3.)*3.)+.55*vn(bi*.33+floor(t*3.)*5.);
bool mos=azar<glitch*.52;
float G=9.*u;vec2 gi=floor(c/G),gc=(gi+.5)*G;
float borde=(gc.x/R.x)+(vn(gi*.12+t*.15)-.5)*.16+(h1(gi)-.5)*.05;
bool maq=mitad>0.&&borde>1.12-mitad*.62;
float L;float A=0.;vec3 tono=vec3(0.),bri=vec3(0.);
if(maq){L=escena((gc-centro*R)/R.y);vec2 z=abs(c-gc)/G;
float s=clamp(abs(L)*2.3,.0,.46);float on=step(max(z.x,z.y),s)*step(.085,s);
L=on*(L<0.?-.30:.34)-.012;
float pu=step(.965,h1(gi+floor(t*2.)))+step(borde,1.19-mitad*.62)*step(.55,h1(gi+floor(t*3.)*7.));
A=min(pu,1.)*step(.05,abs(L));vec2 tg=floor(gi/3.)+floor(t*.7);tono=h1(tg+8.1)>.78?flu[3]:fluor(tg);
A*=smoothstep(.5,.42,max(z.x,z.y));bri=tono*A*.25;if(A>0.)A=step(max(z.x,z.y),.4);
}else if(mos||glitch>0.){
vec2 mc=(bi+.5)*B;L=escena(mos?(mc-centro*R)/R.y:q)*(mos?1.25:1.);
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 b=bi+vec2(x,y);float k4=rey(b),si=max(k4,comun(b));if(si>.5){
vec2 z=mix(b+.5,floor(b/2.)*2.+1.,k4)*B;si*=step(.022,abs(escena((z-centro*R)/R.y)));
vec3 k=mix(fluor(b),flu[3],k4)*si;
vec2 dd=max(abs(c-(b+.5)*B)-B*.5,0.);float l=length(dd)/B,den=step(l,0.);
A=max(A,si*den);tono+=k*den;bri=max(bri,k*(1.-den)*exp(-l*l*7.)*(1.-smoothstep(.7,1.,l)));}}
}
else L=escena(q);
vec2 tz=(c/R-vec2(.14,.85))/vec2(.20,.17);if(R.x>R.y)L*=1.-.6*calma*exp(-dot(tz,tz));
col*=mix(1.,.36,osc);L*=L<0.?mix(1.,.42,osc):mix(1.,.95,osc);
col+=L;
if(lleno>0.){float b2=.5*h1(gi)+.5*vn(gi*.13);
float f=dEstrella(q);float s=smoothstep(.7*px,-.7*px,f)*step(b2,lleno*1.02);
col=mix(col,mix(vec3(.165,.168,.175),vec3(.075,.077,.082),osc),s);}
col=mix(col,tono,A*mix(1.,.5,smoothstep(.62,1.,osc)));
col+=bri*(1.-A)*brillo*mix(1.,.4,smoothstep(.62,1.,osc));
if(ver>0.){float g=12.*u;vec2 i=floor(c/g);float z=.35*h1(i)+.45*vn(i*.3)+.2*(c.x/R.x);
float v=ver*1.25;float al=0.;vec3 tl=vec3(1.);
if(z<v-.22)al=letra(c);else if(z<v)al=step(.3,letra((i+.5)*g))*step(.25,h1(i+floor(t*12.)));
if(z>=v-.22)tl=mix(vec3(1.),fluor(i+floor(t*6.)),step(.45,h1(i+2.3)));
col=mix(col,tl,al);}
col+=(h1(c+fract(t)*91.)-.5)*.014;
o=vec4(col,1.);}`;

const mk = (ty, s) => { const x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x);
  if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
const pr = gl.createProgram();
try { gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); } catch (e) { console.warn(e); return; }
gl.linkProgram(pr); gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.bindAttribLocation(pr, 0, 'a'); const la = gl.getAttribLocation(pr, 'a');
gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
const U = {}; for (const n of ['R', 'px', 't', 'zoom', 'mitad', 'anillo', 'estrella', 'lleno', 'glitch', 'ver', 'osc', 'calma', 'cant', 'flu', 'brillo', 'C', 'P', 'foco', 'centro', 'txt', 'sdf']) U[n] = gl.getUniformLocation(pr, n);
const tex = unit => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return x; };
tex(0); gl.uniform1i(U.txt, 0);

// ---- Campo de distancia de la estrella (una sola vez) ----
{ const N = 112, S = ESTRELLA, n = S.length / 2, D = new Float32Array(N * N), M = 1160, x0 = 521 - M / 2, y0 = 363 - M / 2;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = x0 + (i + .5) / N * M, y = y0 + (j + .5) / N * M; let d = 1e9, dentro = false;
    for (let a = 0, b = n - 1; a < n; b = a++) {
      const ax = S[2 * a], ay = S[2 * a + 1], bx = S[2 * b] - ax, by = S[2 * b + 1] - ay, px_ = x - ax, py = y - ay;
      const h = Math.max(0, Math.min(1, (px_ * bx + py * by) / (bx * bx + by * by || 1))), e = (px_ - bx * h) ** 2 + (py - by * h) ** 2;
      if (e < d) d = e;
      if ((ay > y) !== (ay + by > y) && px_ < bx * py / by) dentro = !dentro;
    }
    D[j * N + i] = Math.sqrt(d) / M * (dentro ? -1 : 1);
  }
  tex(1); gl.uniform1i(U.sdf, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, N, N, 0, gl.RED, gl.FLOAT, D); }

// ---- Palabras: ocupan el mismo lugar que el logotipo ----
const tc = document.createElement('canvas'), g = tc.getContext('2d'); let W = 0, H = 0, dpr = 1, caja = null, puesta = '';
function escribir(p, centro) {
  const clave = p + centro + W + 'x' + H; if (clave === puesta || !caja) return; puesta = clave;
  tc.width = W; tc.height = H; g.fillStyle = g.strokeStyle = '#fff'; g.lineWidth = 44;
  let {x, y, w, h, chico} = caja;
  if (centro) { chico = true; x = W * .05; w = W * .9; h = H * .42; y = 0; }
  if (p === 'LOGO') { const L = chico ? LOGO2 : LOGO; g.save(); g.translate(x, y); g.scale(w / L.w, w / L.w); g.fill(new Path2D(L.d)); g.restore(); }
  else {
    const ls = [...p].map(c => GLIFOS[c]), suma = ls.reduce((a, l) => a + l.w, 0);
    const k = Math.min((chico ? h * .62 : h) / 616, w * .8 / suma);
    // en computador se deja un hueco al centro para la cabeza
    if (centro) y = (H - 616 * k) / 2;
    const libre = (w - suma * k) / (ls.length - 1), cabeza = hero.clientHeight * dpr * .33, base = y + (chico ? 608 * k : h);   // en celular, arriba de la cabeza
    const hueco = chico || (ls.length % 2 === 0 && libre >= cabeza) ? libre : cabeza, mitad = Math.ceil(ls.length / 2) - (p === 'MINIMAL' ? 1 : 0);
    const esp = chico || hueco === libre ? libre : (w - suma * k - hueco) / (ls.length - 2); let cx = x;
    ls.forEach((l, i) => { g.save(); g.translate(cx, base - 608 * k); g.scale(k, k);
      if (l.f) { g.save(); if (l.v) { g.translate(0, 608); g.scale(1, -1); } g.fill(new Path2D(l.f)); g.restore(); }
      if (l.s) g.stroke(new Path2D(l.s)); g.restore();
      cx += l.w * k + (i === mitad - 1 ? hueco : esp); });
  }
  gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc);
}

// ---- Células: 1 > 2 > 4 > 8, posiciones en fracción del ancho y alto ----
const F8 = [[-.37, -.16], [-.22, .10], [-.41, .27], [-.17, .36], [.19, -.06], [.36, -.20], [.25, .28], [.43, .12]];
const prom = (i, n) => { const a = F8.slice(i - i % n, i - i % n + n); return [0, 1].map(k => a.reduce((s, v) => s + v[k], 0) / n); };
const NIV = [F8.map(() => [0, 0]), F8.map((_, i) => prom(i, 4)), F8.map((_, i) => prom(i, 2)), F8], RAD = [.27, .235, .19, .15];
const RGB = new Float32Array(FLUOR.flatMap(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)));
const cl = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
const ss = (x, a, b) => { x = cl(x, a, b); return x * x * x * (x * (6 * x - 15) + 10); };
const pulso = (x, a, r = .5) => Math.max(0, 1 - Math.abs(x - a) / r) ** 1.5;

// s: momento del guion · t: reloj continuo · v: {pal, centro, ver, osc, calma}
function dibujar(s, t, e) {
  s = ((s % T) + T) % T;
  const asp = W / H, et = ss(s, 6.3, 7.9) + ss(s, 7.9, 9.5) + ss(s, 9.5, 11.1) - 3 * ss(s, 19.9, 21.8), n = Math.max(0, Math.min(2, Math.floor(et))), f = et - n;
  const an = ss(s, 20.5, 21.9) * (1 - ss(s, 25.6, 27)), c = new Float32Array(24), esc = Math.sqrt(asp) * (asp < 1 ? 1.12 : 1);
  for (let i = 0; i < 8; i++) {
    const m = k => NIV[n][i][k] + (NIV[n + 1][i][k] - NIV[n][i][k]) * f, v = Math.min(1, et) * .012;
    c[3 * i] = (m(0) + Math.sin(t * .5 + i * 2.1) * v) * asp; c[3 * i + 1] = m(1) + Math.cos(t * .43 + i * 1.7) * v;
    const r = (RAD[n] + (RAD[n + 1] - RAD[n]) * f) * esc * (1 + .02 * Math.sin(t * .9 + i));
    c[3 * i + 2] = r + ((asp < 1 ? .41 * asp : .40) - r) * an;
  }
  const es = 1 - ss(s, 4.3, 6) + ss(s, 25.6, 27.6), ll = 1 - cl(s, 3.5, 4.5) + cl(s, 27.6, 28.7);
  if (e.ver > 0 && e.pal) escribir(e.pal, e.centro);
  const z = 1 + 1.15 * ss(s, 11.2, 13) * (1 - ss(s, 15.3, 17)) + .12 * cl(s, 12, 16) * (1 - ss(s, 15.3, 17));
  gl.uniform2f(U.R, W, H); gl.uniform1f(U.px, dpr / H); gl.uniform1f(U.t, t); gl.uniform1f(U.osc, e.osc); gl.uniform1f(U.calma, e.calma);
  gl.uniform3fv(U.flu, RGB); gl.uniform1f(U.cant, CANTIDAD); gl.uniform1f(U.brillo, BRILLO);
  gl.uniform1f(U.zoom, z); gl.uniform2f(U.foco, -.30 * asp, .1); gl.uniform2f(U.centro, .5, asp < 1 ? .56 : .54);
  gl.uniform1f(U.mitad, ss(s, 15.7, 17.3) * (1 - ss(s, 19.8, 21))); gl.uniform1f(U.anillo, an);
  gl.uniform1f(U.estrella, es); gl.uniform1f(U.lleno, ll);
  gl.uniform1f(U.glitch, Math.max(e.golpe || 0, pulso(s, 4.9), .8 * pulso(s, 11.5), .9 * pulso(s, 20.4), .8 * pulso(s, 26)));
  gl.uniform1f(U.ver, e.ver); gl.uniform3fv(U.C, c);
  const tam = asp < 1 ? asp * 1.16 : Math.min(1.02, asp * .8); gl.uniform3f(U.P, 0, asp < 1 ? -.02 : .03, tam * 1160 / 1041);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

let escala = 1;
function medir() {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
  dpr = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.4e6 / (w * h))) * escala;
  W = cv.width = Math.round(w * dpr); H = cv.height = Math.round(h * dpr); gl.viewport(0, 0, W, H);
  const im = [...hero.querySelectorAll('h1 img')].find(i => i.getBoundingClientRect().width > 0), b = hero.getBoundingClientRect();
  const r = im ? im.getBoundingClientRect() : {left: w * .04, top: b.top + h * .14, width: w * .92};
  const chico = !!im && im.classList.contains('apilado');
  caja = {x: r.left * dpr, y: (r.top - b.top) * dpr, w: r.width * dpr, h: r.width * dpr * (chico ? LOGO2.h / LOGO2.w : LOGO.h / LOGO.w), chico}; puesta = '';
}
document.body.prepend(cv); document.documentElement.classList.add('con-fondo'); medir();

// ---- Recorrido: el bloque que está al centro de la pantalla manda ----
const bloques = [...document.querySelectorAll('[data-s]')];
function donde() {
  const b = hero.getBoundingClientRect(), m = innerHeight / 2;
  if (b.bottom > m) return {portada: true, lejos: -b.top > innerHeight * .1};
  const x = bloques.find(e => { const r = e.getBoundingClientRect(); return r.top <= m && r.bottom > m; });
  return x ? {s: +x.dataset.s, p: x.dataset.p || ''} : null;
}
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const est = {pal: 'LOGO', centro: false, ver: 1, osc: 0, calma: 1};
let s = 0, reloj = 0, antes = 0, id = 0, meta = {portada: true}, vel = 0;
const acerca = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);
function avanzar(d) {
  meta = donde() || meta; reloj += d;
  let quiere = '', osc = 1;
  if (meta.portada) { s += d; vel = 0; osc = 0; const m = s % T, g = GUION.find(x => m >= x[1] && m < x[2]); if (g && !meta.lejos) quiere = g[0]; }
  else {
    quiere = meta.p; osc = meta.p ? .6 : 1;
    let x = (meta.s + .25 * Math.sin(reloj * .35) - s) % T; if (x > T / 2) x -= T; if (x < -T / 2) x += T;
    // viaja por el guion hasta la escena del bloque, con arranque y frenado suaves
    vel += (Math.max(-9, Math.min(9, x * 2.6)) - vel) * Math.min(1, d * 5); s += vel * d;
  }
  s = (s % T + T) % T;
  const c = !meta.portada;
  if (est.pal !== quiere || (quiere && est.centro !== c)) { est.ver = acerca(est.ver, 0, d / .45); if (!est.ver) { est.pal = quiere; est.centro = c; } }
  else if (quiere) est.ver = acerca(est.ver, 1, d / .8);
  // mientras te quedas en una sección, un golpe corto de glitch cada 5 segundos
  const g5 = reloj % 5; est.golpe = meta.portada ? 0 : .75 * Math.max(0, 1 - Math.abs(g5 - 4.6) / .35);
  est.osc += (osc - est.osc) * Math.min(1, d * 2.6); est.calma = acerca(est.calma, c ? 0 : 1, d * 2);
}
// salto directo a la escena (movimiento reducido y pruebas)
function fijar() { meta = donde() || meta; if (meta.portada) s = 0; for (let i = 0; i < 300; i++) avanzar(meta.portada ? 0.0001 : .033); if (meta.portada) { s = window.__s || 0; est.pal = meta.lejos ? '' : 'LOGO'; est.centro = false; est.ver = 1; est.osc = 0; } dibujar(s, reloj, est); }

const h1 = hero.querySelector('h1'); if (h1) h1.style.opacity = 0;   // el logotipo lo dibuja el lienzo; el texto sigue para lectores de pantalla
let lentos = 0, cuenta = 0;
const paso = a => {
  id = requestAnimationFrame(paso); const d = a - antes; if (d < 31) return; antes = a;
  if (d < 500) { cuenta++; if (d > 55) lentos++; if (cuenta === 60) { if (lentos > 30 && escala > .5) { escala *= .75; medir(); } cuenta = lentos = 0; } }   // equipo lento: menos resolución
  avanzar(Math.min(d, 60) / 1000); dibujar(s, reloj, est);
};
const marcha = () => { cancelAnimationFrame(id); if (!quieto && !window.__fondoManual && !document.hidden) { antes = performance.now(); id = requestAnimationFrame(paso); } };
new ResizeObserver(() => { medir(); dibujar(s, reloj, est); }).observe(cv);
document.addEventListener('visibilitychange', marcha);
if (quieto) addEventListener('scroll', fijar, {passive: true});
cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(id); cv.remove(); document.documentElement.classList.remove('con-fondo'); if (h1) h1.style.opacity = ''; });
window.fondoAnn = {fijar, est, avanzar0: avanzar, avanzar: d => { avanzar(d); dibujar(s, reloj, est); }}; dibujar(0, 0, est); marcha();
})();
