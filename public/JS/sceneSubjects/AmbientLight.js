
export class AmbientLight{
    constructor(scene, THREE, intensity){
        this.scene = scene;
        this.THREE = THREE;
        this.intensity = intensity;
        this.object = this.generateAmbientLight();
    }

    generateAmbientLight(){
        const ambientLight = new this.THREE.AmbientLight( 0xffffff, this.intensity ); // soft white light
        this.scene.add( ambientLight ); 
        
        return ambientLight;
    }

    update(){
    }
}