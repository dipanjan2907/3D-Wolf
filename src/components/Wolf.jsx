import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  useTexture,
  useAnimations,
} from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
const Wolf = () => {
  //
  gsap.registerPlugin(useGSAP());
  gsap.registerPlugin(ScrollTrigger);

  useThree(({ camera, scene, gl }) => {
    camera.position.set(0, -0.07, 0.9);

    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  const model = useGLTF("/models/dog.drc.glb");

  const { actions } = useAnimations(model.animations, model.scene);
  useEffect(() => {
    actions["Take 001"]?.play();
  }, [actions]);

  const [normalMap, sampleMatCap, branchMap, branchNormalMap, cover] =
    useTexture([
      "/dog_normals.jpg",
      "/matcap/mat-2.png",
      "models/branches_diffuse.jpg",
      "models/branches_normals.jpg",
      "/cover.jpg",
    ]).map((texture) => {
      texture.flipY = false;
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    });

  const dogMaterial = useMemo(
    () =>
      new THREE.MeshMatcapMaterial({
        matcap: sampleMatCap,
        normalMap: normalMap,
      }),
    [sampleMatCap, normalMap],
  );
  const branchMaterial = useMemo(
    () =>
      new THREE.MeshMatcapMaterial({
        map: branchNormalMap,
        normalMap: branchMap,
      }),
    [branchMap, branchNormalMap],
  );
  const coverMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: cover,
      }),
    [cover],
  );
  useEffect(() => {
    model.scene.traverse((child) => {
      if (!child.isMesh) return;

      if (child.name.includes("DOG")) {
        child.material = coverMaterial;
        child.material = dogMaterial;
      } else child.material = branchMaterial;
    });
  }, [model, dogMaterial, branchMaterial, coverMaterial]);

  const dogModel = useRef(model);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#section1",
        endTrigger: "#section3",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    tl.to(dogModel.current.scene.position, {
      z: "-=0.2",
      y: "+=0.05",
    })
      .to(dogModel.current.scene.rotation, {
        x: `-=${-Math.PI / 18}`,
      })
      .to(
        dogModel.current.scene.rotation,
        {
          y: `+=${-Math.PI / 1.1}`,
          x: `+=${-Math.PI / 18}`,
        },
        "third",
      )
      .to(
        dogModel.current.scene.position,
        {
          x: "-=0.5",
          y: "-=0.1",
          z: "+=0.3",
        },
        "third",
      );
  });
  //
  return (
    <>
      <primitive
        object={model.scene}
        position={[0.2, -0.5, 0]}
        rotation={[Math.PI / 20, Math.PI / 3.5, 0]}
      />
      <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={10} />
    </>
  );
};

export default Wolf;
