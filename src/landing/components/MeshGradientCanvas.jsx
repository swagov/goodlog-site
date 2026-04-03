import { useEffect, useRef } from "react";
import * as THREE from "three";

export const MeshGradientCanvas = () => {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });

    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(canvas.clientWidth, canvas.clientHeight) },
        uC0: { value: new THREE.Color("#72b9bb") },
        uC1: { value: new THREE.Color("#b5d9d9") },
        uC2: { value: new THREE.Color("#ffd1bd") },
        uC3: { value: new THREE.Color("#ffebe0") },
        uC4: { value: new THREE.Color("#8cc5b8") },
        uC5: { value: new THREE.Color("#dbf4a4") },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }`,
      fragmentShader: `
        precision highp float;
        uniform float uTime;
        uniform vec2 uRes;
        uniform vec3 uC0,uC1,uC2,uC3,uC4,uC5;
        varying vec2 vUv;

        vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
        vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
        vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}

        float snoise(vec2 v){
          const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
          vec2 i=floor(v+dot(v,C.yy));
          vec2 x0=v-i+dot(i,C.xx);
          vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
          vec4 x12=x0.xyxy+C.xxzz;
          x12.xy-=i1;
          i=mod289(i);
          vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
          vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);
          m=m*m;m=m*m;
          vec3 x=2.*fract(p*C.www)-1.;
          vec3 h=abs(x)-.5;
          vec3 ox=floor(x+.5);
          vec3 a0=x-ox;
          m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
          vec3 g;
          g.x=a0.x*x0.x+h.x*x0.y;
          g.yz=a0.yz*x12.xz+h.yz*x12.yw;
          return 130.*dot(m,g);
        }

        float fbm(vec2 p){
          float v=0.,a=.5;
          for(int i=0;i<5;i++){v+=a*snoise(p);p*=2.;a*=.5;}
          return v;
        }

        void main(){
          vec2 uv=vUv;
          float asp=uRes.x/uRes.y;
          vec2 p=vec2(uv.x*asp,uv.y);
          float t=uTime*0.42;

          float n1=fbm(p*1.1+t*.25);
          float n2=fbm(p*1.4-t*.18+3.14);
          float n3=fbm(p*.75+vec2(t*.12,-t*.08));

          float ang=(n1+n2)*.65*3.14159;
          vec2 d=p+vec2(cos(ang),sin(ang))*.28;

          float m1=snoise(d*.9+t*.18)*.5+.5;
          float m2=snoise(d*1.2-t*.13+5.)*.5+.5;
          float m3=snoise(d*.65+t*.09+10.)*.5+.5;
          float m4=snoise(d*.85+vec2(-t*.1,t*.07))*.5+.5;
          float m5=snoise(d*1.05+vec2(t*.14,-t*.11)+7.)*.5+.5;

          vec3 col=uC3;
          col=mix(col,uC2,smoothstep(.15,.75,m1));
          col=mix(col,uC0,smoothstep(.25,.7,m2)*.55);
          col=mix(col,uC1,smoothstep(.3,.8,m3)*.5);
          col=mix(col,uC4,smoothstep(.2,.65,m4)*.45);
          col=mix(col,uC5,smoothstep(.35,.85,m5)*.35);
          col=mix(col,uC3,smoothstep(.4,.9,n3)*.3);

          col=mix(col,vec3(1.),0.18);

          float vig=1.-length(uv-.5)*.35;
          col*=vig;

          gl_FragColor=vec4(col,1.);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      material.uniforms.uTime.value = performance.now() * 0.001;
      renderer.render(scene, camera);
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      renderer.setSize(width, height);
      material.uniforms.uRes.value.set(width, height);
    };

    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
};
