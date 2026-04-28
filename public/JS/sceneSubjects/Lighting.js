
export class Lighting{
    constructor(scene, THREE){
        this.scene = scene;
        this.THREE = THREE;
        this.object = this.generateLighting();
    }

    generateLighting(){
        const lighting = new this.THREE.PointLight(0x062d89, 30, 150, 1.7);
        lighting.position.set(200,101,300);
        this.scene.add(lighting);
        /*const sphereSize = 5;
        const pointLightHelper = new this.THREE.PointLightHelper( lighting, sphereSize );
        this.scene.add( pointLightHelper );*/
        
        return lighting;
    }

    update(){
        if(Math.random() > 0.93 || this.object.power > 100){
            if(this.object.power < 100){
                this.object.position.set(
                    Math.random() * 400-200,
                    101,
                    300 + Math.random() * 200,
                );
            }
            this.object.power = 5 + Math.random() * 500;
        }
    }
}