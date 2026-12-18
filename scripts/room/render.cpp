// Offline pinhole camera and analytic ray tracer. World units are metres.
// X points right, Y up, Z into the room from the rear wall.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <dispatch/dispatch.h>
using namespace std;
using V = float __attribute__((ext_vector_type(3)));
float dot(V a,V b){ V v=a*b;return v.x+v.y+v.z; }
V unit(V a){return a/sqrtf(dot(a,a));}
V cross(V a,V b){return a.yzx*b.zxy-a.zxy*b.yzx;}
float sat(float x){return clamp(x,0.f,1.f);}
float smooth(float x){x=sat(x);return x*x*(3-2*x);}
float fract(float x){return x-floorf(x);}
float noiseHash(int a,int b){
 unsigned n=unsigned(a)*1597334677u+unsigned(b)*3812015801u;
 n=(n^(n>>16))*2246822519u;return float(n^(n>>13))*2.3283064e-10f;
}
float grain(float x,float y){return noiseHash(floorf(x),floorf(y))-.5f;}
V mix(V a,V b,float t){return a+(b-a)*t;}
constexpr V X={1,0,0},Y={0,1,0},Z={0,0,1},white={1,1,1};

constexpr float R=.045f;
unsigned char plates[3][1024][1536][3];
V sample(int i,int x,int y){
 auto c=plates[i][y][x];
 return V{float(c[0]),float(c[1]),float(c[2])};
}
// Alternating passes, with a short lateral roll at each end.
float pass(float u){
 float a=sat(u/.83f);
 return .66f*a+.34f*smooth(a);
}
struct Tube{V a,axis,colour;float length,r;int material;};
struct Shot{

 V eye={0,0,5},centre,axis=X,normal,stick,paint;
 float time,spin;
 int side;
 vector<Tube> parts;
 void tube(V a,V b,float r,V colour,int mat=0){
   parts.push_back({a,unit(b-a),colour,sqrtf(dot(b-a,b-a)),r,mat});
 }

 Shot(float t):time(t){
   side=t>=5.6f;
   float p=side?clamp((t-6)/.94f,0.f,10.9999f):min(t/.43f,11.9999f);
   int lane=int(p);
   float shift=lane==(side?10:11)?0:smooth((fract(p)-.83f)/.17f);
   float run=pass(fract(p));
   if(lane%2)run=1-run;
   float x=-2.05f+(side?lane+shift:11-lane-shift)*.409f;
   float bend=smooth((t-5.16f)/.84f),leave=smooth((t-16.34f)/.72f);
   normal=unit(mix(-Y,Z,bend));
   centre=mix(V{x,1.435f,.085f+1.77f*run},V{x,1.395f-2.42f*run,R},bend);
   centre+=(-Y+Z)*(.19f*4*bend*(1-bend)+leave*1.35f);
   stick=unit(mix(V{.07f,-1,.35f},V{.09f,-.98f+.79f*run,.73f},bend));
   spin=(side?-2.42f:1.77f)*run/R;
   paint=mix(V{252,242,222},V{153,151,112},bend);
   // Roller sleeve, spindle, bent chrome cage, ferrules and extension pole.
   V steel={164,174,178},rubber={28,38,36},brass={211,163,77};
   tube(centre-axis*.222f,centre+axis*.222f,R,paint,1);
   for(int s:{-1,1}){
     tube(centre+axis*(s*.222f),centre+axis*(s*.225f),.034f,rubber);
     tube(centre+axis*(s*.225f),centre+axis*(s*.228f),.014f,steel,2);
   }
   V a=centre+axis*.224f,b=centre+axis*.247f,c=b+stick*.109f,d=centre+stick*.161f;
   tube(a,b,.006f,steel,2);tube(b-stick*.005f,c+stick*.005f,.006f,steel,2);
   tube(c,d,.006f,steel,2);
   auto grip=[&](float l,float h,float radius,V col,int m=0){
      tube(centre+stick*l,centre+stick*h,radius,col,m);
   };
   grip(.155,.23,.006,steel,2);grip(.215,.253,.017,brass,2);
   grip(.25,.445,.021,rubber,3);grip(.44,.49,.024,brass);
   grip(.485,.96,.014,steel,2);grip(.95,1.06,.024,rubber,3);
   grip(1.05,3.35,.018,brass);

 }
 V trace(int x,int y)const{
   V base=sample(0,x,y),day=sample(1,x,y);
   if(time>=17.06f){
     float furnish=smooth((time-17.2f-.85f*smooth((850-y)/300.f))/1.55f);
     float dusk=smooth((time-19.65f-.45f*smooth(x/600.f))/3.48f);
     return mix(mix(base,day,furnish),sample(2,x,y),dusk);
   }
   V ray=unit(V{float(x-768),float(512-y),-1120});
   // Cull rays outside the projected tool bounds.
   if(abs(x-768-centre.x*224)<730 && y>500-centre.y*360-220){
   float hit=100;
   const Tube* obj=nullptr;
   V n={};
   for(const auto &c:parts){
     V v=eye-c.a;
     float m=dot(ray,c.axis),h=dot(v,c.axis);
     float A=1-m*m,B=dot(ray,v)-m*h,C=dot(v,v)-h*h-c.r*c.r;
     float disc=B*B-A*C;
     if(disc<0)continue;
     float t=(-B-sqrtf(disc))/A,q=h+t*m;
     if(t>0&&t<hit&&q>=0&&q<=c.length){
        hit=t;obj=&c;n=(v+t*ray-q*c.axis)/c.r;
     }
     float cap=m>0?0:c.length;
     t=(cap-h)/m;
     if(t>0&&t<hit&&dot(v+ray*t,v+ray*t)-cap*cap<c.r*c.r){
       hit=t;obj=&c;n=m>0?-c.axis:c.axis;
     }
   }
   V P=eye+ray*hit;
   const V sun=unit(V{-1,.48f,.64f});
   if(obj){
     float light=.59f+.38f*max(0.f,dot(sun,n))+.12f*n.y-.08f*n.x;
     V colour=obj->colour;
     if(obj->material==1){
       float theta=atan2f(dot(n,normal),dot(n,side==0?-Z:Y))+spin;
       float u=dot(P-centre,axis);
       float fuzz=grain(u*650,theta*32)*.15f+grain(u*240,theta*12)*.09f;
       light+=fuzz+.08f*cosf(theta*4)+.05f*cosf(theta*9);
       colour=mix(colour,white*250,.16f);
     }else if(obj->material==2){
       V r=ray-2*dot(n,ray)*n;
       light=.28f+.78f*abs(r.y)+.6f*smooth((-r.x-.3f)*5);
       if(abs(r.y-.35f)<.09f)light=1.55f;
     }else if(obj->material==3){
       light+=.26f*sinf(dot(P-centre,stick)*620);
     }
     return colour*light+white*(22*powf(max(0.f,dot(unit(sun-ray),n)),24));
   }

   }
   float seam=185-.006f*x;
   bool ceiling=y<seam;
   bool wall=!ceiling && x>254 && x<1280 && y<756;
   if((ceiling && x>y*1.37f+3)||wall){
     float d=ceiling?1658.f/(512-y):5;
     V pos={(x-768)*d/1120,(512-y)*d/1120,5-d};
     float laneX=(pos.x+2.05f)/.409f;
     int lane=roundf(laneX);
     float stroke=ceiling?(pos.z-.085f)/1.77f:(1.395f-pos.y)/2.42f;
     float phase=ceiling?time/.43f-(11-lane):(time-6)/.94f-lane;
     if(lane%2)stroke=1-stroke;
     float edge=grain(x,y)*.006f;
     float wet=phase<0?0:phase>=.83f?1:smooth((pass(phase)-stroke+edge+.009f)*55);
     // Edges and trim are cut in before rolling.
     if(lane<0||lane>(ceiling?11:10)||stroke<0||stroke>1)wet=1;
     V primer=ceiling?base*V{.68f,.72f,.77f}:base*V{.92f,.89f,.94f}+V{57,49,56};
     base=mix(primer,base,wet);
     V diff=pos-centre;
     diff.x=max(0.f,abs(diff.x)-.22f);
     base*=1-.42f*expf(-dot(diff,diff)*130)-.15f*expf(-dot(diff,diff)*14);
   }
   return base;
 }
};
int main(int argc,char**argv){
 if(argc<6)return 1;
 FILE *in=fopen(argv[1],"rb");if(!in||fread(plates,1,sizeof plates,in)!=sizeof plates)return 2;
 int w=atoi(argv[2]),h=w*2/3,fps=atoi(argv[3]),frames=atoi(argv[5]);
 vector<unsigned char> buf(w*h*3);
 for(int i=0;i<frames;i++){
   Shot shot(atof(argv[4])+float(i)/fps);
   auto render=[&](size_t j){
     for(int x=0;x<w;x++){

       V col=shot.trace(x*1536/w,j*1024/h);
       for(int c=0;c<3;c++)buf[(j*w+x)*3+c]=clamp(col[c],0.f,255.f);
     }
   };
   dispatch_apply_f(h,dispatch_get_global_queue(0,0),&render,[](void*fn,size_t j){(*static_cast<decltype(render)*>(fn))(j);});
   fwrite(buf.data(),1,buf.size(),stdout);
 }
}
