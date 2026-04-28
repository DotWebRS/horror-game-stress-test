import { Wall } from "./Wall.js";

export class Room{
    constructor(scene, THREE, size, position, wallsToDraw, roomTextures, windowParams){
        this.scene = scene;
        this.THREE = THREE;
        this.size = size;
        this.position = position;
        this.wallsToDraw = wallsToDraw[0];
        this.roomTextures = roomTextures[0];
        this.windowsParams = windowParams;
        this.walls = this.generateWalls();
        this.ground = this.generateGround();
        //this.ceiling = this.generateCeiling();
    }

    generateWalls(){
        let walls = [];
        if(this.wallsToDraw.left){
            walls.push(new Wall(this.scene, this.THREE, new this.THREE.Vector3(this.size.x,this.size.y,0.2), this.position, new this.THREE.Vector3(this.size.x/2,0,0), new this.THREE.Vector3(0,Math.PI/2,0), this.roomTextures.wall, this.windowsParams[0]));
        }
        if(this.wallsToDraw.right){
            walls.push(new Wall(this.scene, this.THREE, new this.THREE.Vector3(this.size.x,this.size.y,0.2), this.position, new this.THREE.Vector3(-this.size.x/2,0,0), new this.THREE.Vector3(0,Math.PI/2,0), this.roomTextures.wall, this.windowsParams[1]))
        }
        if(this.wallsToDraw.back){
            walls.push(new Wall(this.scene, this.THREE, new this.THREE.Vector3(this.size.x,this.size.y,0.2), this.position, new this.THREE.Vector3(0,0,this.size.z/2), new this.THREE.Vector3(0,0,0), this.roomTextures.wall, this.windowsParams[2]));
        }
        if(this.wallsToDraw.front){
            walls.push(new Wall(this.scene, this.THREE, new this.THREE.Vector3(this.size.x,this.size.y,0.2), this.position, new this.THREE.Vector3(0,0,-this.size.z/2), new this.THREE.Vector3(0,0,0), this.roomTextures.wall, this.windowsParams[3]));
        }
            
        
        return walls;
    }
    generateGround(){
        const geometry = new this.THREE.BoxGeometry( this.size.x, 0.2, this.size.z );
        const texture = new this.THREE.TextureLoader().load( this.roomTextures.floor );
        texture.wrapS = this.THREE.RepeatWrapping;
        texture.wrapT = this.THREE.RepeatWrapping;
        texture.repeat.set( 5, 5 );
        const material = new this.THREE.MeshStandardMaterial( {map: texture} );
        const ground = new this.THREE.Mesh( geometry, material );
        ground.castShadow = true;
        ground.receiveShadow = true;
        ground.position.set(this.position.x, this.position.y-this.size.y/2, this.position.z);
        this.scene.add( ground );
        
        return ground;
    }

    generateCeiling(){
        const geometry = new this.THREE.BoxGeometry( this.size.x, 0.2, this.size.z );
        const texture = new this.THREE.TextureLoader().load( this.roomTextures.ceiling );
        texture.wrapS = this.THREE.RepeatWrapping;
        texture.wrapT = this.THREE.RepeatWrapping;
        texture.repeat.set( 1, 1 );
        const material = new this.THREE.MeshStandardMaterial( {map: texture} );
        const ceiling = new this.THREE.Mesh( geometry, material );
        ceiling.position.set(this.position.x, this.position.y+this.size.y/2, this.position.z);
        this.scene.add( ceiling );
        
        return ceiling;
    }

    update(){        
    }
}