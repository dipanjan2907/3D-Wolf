import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
const Wolf = () => {
  useThree(({ camera, scene, gl }) => {
    console.log(camera.position);
  });

  return (
    <>
      <mesh>
        <meshBasicMaterial color={"yellow"}></meshBasicMaterial>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      <OrbitControls></OrbitControls>
    </>
  );
};

export default Wolf;
