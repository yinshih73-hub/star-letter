import{S as p,P as f,B as m,W as u,a as c,b as v,C as x,A as w,c as g}from"./three-B6E4fkRV.js";import{c as M,a as P,h as y,t as S,r as A}from"./index-CoNjynOc.js";class B{scene=new p;camera=new f(45,1,.01,50);mist=new m;field=C(this.mist);renderer;constructor(e,t){this.renderer=new u({canvas:e,context:t,alpha:!0,premultipliedAlpha:!1}),this.scene.add(this.field),this.camera.position.z=3.1}resize(e,t,a){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(a),this.renderer.setSize(e,t,!1)}draw(e,t,a,h,r,o,n){const l=Math.min(e,t),i=this.field,d=i.material.uniforms;d.time.value=a,d.alpha.value=r,d.tint.value.set(M[h]).convertLinearToSRGB(),d.pixel.value=this.renderer.getPixelRatio()*P(l/630,.65,2),this.mist.setDrawRange(0,o?14500:7200),i.rotation.y=Math.sin(a*.55)*.28+Math.sin(n)*.32,i.rotation.z=Math.sin(a*.3)*.055,i.scale.setScalar(Math.min(e*.32,t*.301)/t*2.51*(1+.022*Math.sin(a*3.6))),this.renderer.render(this.scene,this.camera)}dispose(){this.mist.dispose(),this.field.material.dispose(),this.renderer.dispose(),this.renderer.getContext().isContextLost()||this.renderer.forceContextLoss()}}function C(s){const e=A(15),t=[],a=[];for(let r=0;r<14500;r++){const o=y(e()),n=S*e(),l=(e()+e()+e()-1.5)*.18,i=1+l*Math.cos(n)-(e()>.94?e()*.35:0);t.push(o.x*i,-o.y*i,l*Math.sin(n)*2),a.push(e())}s.setAttribute("position",new c(new Float32Array(t),3)),s.setAttribute("seed",new c(new Float32Array(a),1));const h=new v({transparent:!0,depthWrite:!1,blending:w,uniforms:{alpha:{value:1},time:{value:0},pixel:{value:1},tint:{value:new x}},vertexShader:`attribute float seed;
    uniform float time,pixel;
    varying float life, heat;
    void main(){
      vec3 pos=position;
      float a=seed*133.0+time*(0.4+seed);
      pos.xy+=0.011*vec2(sin(a),cos(a*1.6));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      life=.34+.66*pow(.5+.5*cos(a*2.7),3.);
      heat=seed;
      gl_PointSize=pixel*(2.1+pow(seed,9.)*4.6)*3.1/gl_Position.w;
    }`,fragmentShader:`uniform vec3 tint;
    uniform float alpha;
    varying float life, heat;
    void main(){
      float r=length(gl_PointCoord-vec2(.5));
      gl_FragColor=vec4(mix(tint,vec3(1.,.85,.68),pow(heat,14.)),alpha*life*(.82-smoothstep(.0,.5,r)*.82));
    }`});return new g(s,h)}export{B as ParticleHeart};
