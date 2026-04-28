
import {PointerLockControls} from 'https://cdn.jsdelivr.net/npm/three@0.127.0/examples/jsm/controls/PointerLockControls.js';
export class PLControls{
    constructor(scene, THREE, camera, renderer){
        this.scene = scene;
        this.THREE = THREE;
        this.camera = camera;
        this.renderer = renderer;
        this.moveForward = false;
        this.moveBackward = false;
        this.moveLeft = false;
        this.moveRight = false;
        this.canJump = false;

        this.prevTime = performance.now();
        this.velocity = new THREE.Vector3();
        this.direction = new THREE.Vector3();
        this.controls = this.buildControls();
    }

    buildControls(){
        const controls = new PointerLockControls(this.camera, this.renderer.domElement);
        this.camera.position.set(0,0,350);
        return controls;
    }
    onKeyDown = function ( event ) {

        switch ( event.code ) {

            case 'ArrowUp':
            case 'KeyW':
                this.moveForward = true;
                break;

            case 'ArrowLeft':
            case 'KeyA':
                this.moveLeft = true;
                break;

            case 'ArrowDown':
            case 'KeyS':
               this.moveBackward = true;
                break;

            case 'ArrowRight':
            case 'KeyD':
                this.moveRight = true;
                break;

            case 'Space':
                if ( this.canJump === true ) velocity.y += 350;
                this.canJump = false;
                break;

        }

    };

    onKeyUp = function ( event ) {

        switch ( event.code ) {

            case 'ArrowUp':
            case 'KeyW':
                this.moveForward = false;
                break;

            case 'ArrowLeft':
            case 'KeyA':
                this.moveLeft = false;
                break;

            case 'ArrowDown':
            case 'KeyS':
               this.moveBackward = false;
                break;

            case 'ArrowRight':
            case 'KeyD':
                this.moveRight = false;
                break;

        }

    };
    update(){
        const time = performance.now();

        if ( this.controls.isLocked === true ) {

            /*raycaster.ray.origin.copy( this.controls.getObject().position );
            raycaster.ray.origin.y -= 10;

            const intersections = raycaster.intersectObjects( objects );

            const onObject = intersections.length > 0;*/

            const onObject = false;

            const delta = ( time - this.prevTime ) / 8000;

            this.velocity.x -= this.velocity.x * 10.0 * delta;
            this.velocity.z -= this.velocity.z * 10.0 * delta;

            this.velocity.y -= 9.8 * 100.0 * delta; // 100.0 = mass

            this.direction.z = Number( this.moveForward ) - Number(this.moveBackward );
            this.direction.x = Number( this.moveRight ) - Number( this.moveLeft );
            this.direction.normalize(); // this ensures consistent movements in all directions

            if ( this.moveForward ||this.moveBackward ) this.velocity.z -= this.direction.z * 400.0 * delta;
            if ( this.moveLeft || this.moveRight ) this.velocity.x -= this.direction.x * 400.0 * delta;

            /*if ( onObject === true ) {

                this.velocity.y = Math.max( 0, this.velocity.y );
                this.canJump = true;

            }*/

            this.controls.moveRight( - this.velocity.x * delta );
            this.controls.moveForward( - this.velocity.z * delta );

            /*this.controls.getObject().position.y += ( this.velocity.y * delta ); // new behavior

            if ( this.controls.getObject().position.y < 10 ) {

                this.velocity.y = 0;
                this.controls.getObject().position.y = 10;

                this.canJump = true;

            }*/

        }

        this.prevTime = time;
    }
}