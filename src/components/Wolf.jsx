import { useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
const Wolf = () => {
  //

  useThree(({ camera, scene, gl }) => {
    camera.position.z = 0.7;
  });

  const model = useGLTF("/models/dog.drc.glb");

  return (
    <>
      <primitive
        object={model.scene}
        position={[0.1, -0.5, 0]}
        rotation={[0, Math.PI / 4, 0]}
      />
      <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={10} />
      <OrbitControls />
    </>
  );
};

export default Wolf;
