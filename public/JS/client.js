import {SceneManager} from './SceneManager.js';

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.127.0/build/three.module.js';


const canvas = document.getElementById("canvas");
const sceneManager = new SceneManager(canvas);

bindEventListeners();
render();

function bindEventListeners(){
    window.onresize = resizeCanvas;
    /*document.body.addEventListener("click", ()=>{
        sceneManager.controls.controls.lock();
    });
    document.addEventListener( 'keydown', (event)=>{
        sceneManager.controls.onKeyDown(event); 
    });
	document.addEventListener( 'keyup', (event)=>{
        sceneManager.controls.onKeyUp(event); 
    });*/
    document.addEventListener( "keypress", (event)=>{
        if(event.key == "p"){
            sceneManager.addPlayer(new THREE.Vector3(Math.random()*8-5, -1.8, Math.random()*8-5).add(sceneManager.centerPoint), new THREE.Vector3(0,Math.PI/2,0), 0.025, "player" + sceneManager.sceneSubjects.length);
        }
    });
	resizeCanvas();	
}
function resizeCanvas(){
    canvas.style.width = '100%';
	canvas.style.height= '100%';
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    sceneManager.onWindowResize();
}

function render(){
    requestAnimationFrame(render);
    sceneManager.update();
}