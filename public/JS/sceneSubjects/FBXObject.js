
export class FBXObject{
    constructor(scene, THREE, FBXLoader, objectPath, position, rotation, scale, name){
        this.scene = scene;
        this.THREE = THREE;
        this.FBXLoader = FBXLoader;
        this.objectPath = objectPath;
        this.position = position;
        this.rotation = rotation;
        this.scale = scale;
        this.name = name;
        this.mixer;
        this.animationAction;
        this.objectReady = false;
        this.clock = new this.THREE.Clock();
        this.object = this.generateFBXObject();
    }

    generateFBXObject(){
        let FBXObject;
        const loader = new this.FBXLoader();
        loader.load(
            this.objectPath,
            (object)=>{
                this.object = object;
                if(this.scale != 1){
                    this.object.scale.set(this.scale,this.scale,this.scale);
                }
                this.object.position.set(this.position.x, this.position.y, this.position.z);
                this.object.rotation.set(this.rotation.x, this.rotation.y, this.rotation.z);
                this.object.name = this.name;
                this.object.traverse((child) => {
                    if(child.isMesh){
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });
                console.log(this.object);
                if(this.object.animations){
                    this.mixer = new this.THREE.AnimationMixer(this.object);
                    this.animationAction = this.mixer.clipAction(this.object.animations[0]);
                    this.animationAction.setLoop(this.THREE.LoopRepeat);
                    this.animationAction.play();
                    console.log("dsa");
                }
                this.scene.add(this.object);
                this.objectReady = true;
            })
        
        return FBXObject;
    }

    update(){
        let delta = this.clock.getDelta();
        if(this.objectReady)
            if(this.mixer){
                this.mixer.update(delta);
            }        
    }
}