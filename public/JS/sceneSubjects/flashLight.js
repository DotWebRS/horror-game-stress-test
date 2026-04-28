
export class FlashLight{
    constructor(scene, THREE, camera, position, target){
        this.scene = scene;
        this.THREE = THREE;
        this.camera = camera;
        this.position = position;
        this.target = target;
        this.flashLightTarget = this.generateFlashLightTarget();
        this.object = this.generateFlashLight();
    }

    generateFlashLight(){
        let flashLight = new this.THREE.SpotLight( 0xffffff, 0.5 );
        flashLight.angle = Math.PI/6;
        flashLight.position.set(0,0,0);
        flashLight.target = this.flashLightTarget;
        flashLight.castShadow = true;
        flashLight.shadow.bias = 0;
        flashLight.shadow.mapSize.width = 4096;
        flashLight.shadow.mapSize.height = 4096;
        flashLight.shadow.camera.near = 0.1;
        flashLight.shadow.camera.far = 100;
        flashLight.shadow.camera.fov = 5;   
        this.camera.add(flashLight);
        this.scene.add(this.camera);
        /*const spotLightHelper = new this.THREE.SpotLightHelper( flashLight );
        this.scene.add( spotLightHelper );*/
        
        return flashLight;
    }

    generateFlashLightTarget(){
        let flashLightTarget = new this.THREE.Object3D();
        flashLightTarget.position.set(0,0,-5000);
        this.camera.add(flashLightTarget);
        
        return flashLightTarget;
    }        

    update(){
        this.object.position.set(this.position.x, this.position.y, this.position.z); //-22,47,8 //0.3,-0.5,0 x:-22 = 47 : -0.5 => x = 0.23404255319
        this.flashLightTarget.position.set(this.target.x, this.target.y, this.target.z);
    }
}