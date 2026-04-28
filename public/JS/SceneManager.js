import { AmbientLight } from './sceneSubjects/AmbientLight.js';
import { House } from './sceneSubjects/House.js';
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.127.0/build/three.module.js';
import { FBXLoader } from 'https://cdn.jsdelivr.net/npm/three@0.127.0/examples/jsm/loaders/FBXLoader.js';
import { FBXObject } from './sceneSubjects/FBXObject.js';
import { Zombie} from './sceneSubjects/Zombie.js';
import { PLControls } from './PLControls.js';
import {OrbitControls} from 'https://cdn.jsdelivr.net/npm/three@0.127.0/examples/jsm/controls/OrbitControls.js';
import { FlashLight } from './sceneSubjects/flashLight.js';
import { Lighting } from './sceneSubjects/Lighting.js';
import { Player } from './sceneSubjects/Player.js';

export class SceneManager{
    constructor(canvas) {
        this.canvas = canvas;
        this.clock = new THREE.Clock();
        this.screenDimensions = {
            width: canvas.width,
            height: canvas.height
        }
        this.THREE = THREE;
        this.scene = this.buildScene();
        this.centerPoint = new THREE.Vector3(0,0,350);
        this.renderer = this.buildRenderer(this.screenDimensions);
        this.camera = this.buildCamera(this.screenDimensions);
        this.controls = this.buildControls();
        this.sceneSubjects = this.createSceneSubjects(this.scene);
    }

    buildScene(){
        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#000000");
        return scene;
    }

    buildRenderer({width, height}){
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.gammaOutput = true;
        renderer.shadowMap.enabled = true
        renderer.localClippingEnabled = true;
        return renderer;
    }

    buildCamera({width, height}){
        const aspectRation = width/height;
        const fieldOfView = 75;
        const nearPlane = 0.1;
        const farPlane = 1000;
        const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRation, nearPlane, farPlane);
        camera.position.z = 5;

        return camera;
    }

    buildControls(){
        const controls = new OrbitControls(this.camera, this.renderer.domElement);//new PLControls(this.scene, THREE, this.camera, this.renderer, this.centerPoint);
        controls.target.set(this.centerPoint.x, this.centerPoint.y, this.centerPoint.z);
        this.camera.position.set(3,10,355);
        console.log(controls);
        return controls;
    }

    createSceneSubjects(scene){
        const sceneSubjects = [
            //new AmbientLight(scene, THREE, 0.01),
            new Lighting(scene, THREE),
            //new FlashLight(scene, this.THREE, this.camera, new THREE.Vector3(0.23404255319, -0.5, -0.08510638297), new THREE.Vector3(0,0,-500)),
            new House(scene, THREE, this.centerPoint),
            new FBXObject(scene, THREE, FBXLoader, './OBJ/Loop.FBX', new THREE.Vector3(4.5,1.5,-4.5).add(this.centerPoint), new THREE.Vector3(0,-Math.PI/4.1956648,0), 0.013, "hanging-loop"),
            new FBXObject(scene, THREE, FBXLoader, './OBJ/Radiator.FBX', new THREE.Vector3(3.8,-1.8,-4.8).add(this.centerPoint), new THREE.Vector3(-Math.PI/2,0,0), 0.013, "radiator"),
            new Zombie(scene, THREE, FBXLoader, './OBJ/Slender_crowling.fbx', new THREE.Vector3(-13,-1.6,-4).add(this.centerPoint), new THREE.Vector3(0,Math.PI/2,0), 0.009, "zombie"),
        ];
        return sceneSubjects;
    }

    addPlayer(position, rotation, scale, name){
        this.sceneSubjects.push(new Player(this.scene, THREE, FBXLoader, './OBJ/Player_walking.fbx', position, rotation, scale, name));//new THREE.Vector3(0,-1.8,-2).add(this.centerPoint), 0.025
    }

    update(){
        const elapsedTime = this.clock.getElapsedTime();
        this.sceneSubjects.forEach(sceneSubject => {
            sceneSubject.update();
        });
        this.controls.update();
        this.controls.update(elapsedTime);
        //requestAnimationFrame(this.update);
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize(){
        const {width, height} = canvas;

        this.screenDimensions.width = width;
        this.screenDimensions.height = height;

        this.camera.aspect = width/height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.render(this.scene, this.camera);
    }
}