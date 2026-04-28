import { FBXObject } from "./FBXObject.js";
import TWEEN from 'https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js';
import { FlashLight } from "./flashLight.js";
export class Player{
    constructor(scene, THREE, FBXLoader, objectPath, position, rotation, scale, name){
        this.scene = scene;
        this.THREE = THREE;
        this.FBXLoader = FBXLoader;
        this.objectPath = objectPath;
        this.position = position;
        this.rotation = rotation;
        this.scale = scale;
        this.name = name;
        this.flashLightAttached = false;
        this.flashLight;
        this.object = this.generatePlayer();
        this.walking();
    }

    generatePlayer(){
        let player = new FBXObject(this.scene, this.THREE, this.FBXLoader, this.objectPath, this.position, this.rotation, this.scale, this.name);
        return player;
    }

    walking(){
        let backFirstDirection = new this.THREE.Vector3(0,0,0).add(this.position);
        let frontFirstDirection = new this.THREE.Vector3(2, 0, 0).add(this.position);
        let backSecondDirection = new this.THREE.Vector3(0,0,0).add(this.position);
        let frontSecondDirection = new this.THREE.Vector3(2, 0, 0).add(this.position);
        let tweenRotateTo = new this.THREE.Vector3(0, Math.PI/2, 0);
        let tweenInitialRotate = new this.THREE.Vector3(0,-Math.PI/2,0);
        let tweenRotationToBack = new TWEEN.Tween(tweenInitialRotate)
                                        .to(tweenRotateTo)
                                        .onUpdate(()=>{
                                            this.object.object.rotation.y = -tweenInitialRotate.y;
                                        })
                                        .onComplete(()=>{
                                            tweenInitialRotate.set(0,-Math.PI/2,0);
                                            tweenSecondDirection.start();
                                        });
        let tweenRotationToFront = new TWEEN.Tween(tweenInitialRotate)
                                    .to(tweenRotateTo)
                                    .onUpdate(()=>{
                                        this.object.object.rotation.y = tweenInitialRotate.y;
                                    })
                                    .onComplete(()=>{
                                        tweenInitialRotate.set(0,-Math.PI/2,0);
                                        tweenFirstDirection.start();
                                    })
        let tweenSecondDirection = new TWEEN.Tween(frontSecondDirection)
                                    .to(backSecondDirection, 5000)
                                    .onUpdate(()=>{
                                        this.object.object.position.set(frontSecondDirection.x, frontSecondDirection.y, frontSecondDirection.z);
                                    })
                                    .onComplete(()=>{
                                        frontSecondDirection.set(2, 0, 0).add(this.position);
                                        tweenRotationToFront.start();
                                    });
        let tweenFirstDirection = new TWEEN.Tween(backFirstDirection)
                                    .to(frontFirstDirection, 5000)
                                    .onUpdate(()=>{
                                        this.object.object.position.set(backFirstDirection.x, backFirstDirection.y, backFirstDirection.z);
                                    })
                                    .onComplete(()=>{
                                        backFirstDirection.set(0,0,0).add(this.position);
                                        tweenRotationToBack.start();
                                    })
                                    .start();
    }

    update(){
        if(this.object.objectReady){
            this.object.update();
        }
        if(this.object.objectReady && !this.flashLightAttached){
            this.flashLight = new FlashLight(this.scene, this.THREE, this.object.object, new this.THREE.Vector3(-22,47,8), new this.THREE.Vector3(0,0,500));
            this.flashLightAttached = true;
        }
        this.flashLight.update();
        TWEEN.update();
    }
}