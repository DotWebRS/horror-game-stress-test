export class Wall{
    constructor(scene, THREE, size, position, wallPosition, wallRotation, wallTexture, windowsParams){
        this.scene = scene;
        this.THREE = THREE;
        this.size = size;
        this.position = position;
        this.wallPosition = wallPosition;
        this.wallRotation = wallRotation;
        this.wallTexture = wallTexture;
        this.wall = this.generateWall();
        this.generateWindows(windowsParams[0], windowsParams[1]);
    }

    generateWall(){
        const geometry = new this.THREE.BoxGeometry( this.size.x, this.size.y, this.size.z );
        const texture = new this.THREE.TextureLoader().load( this.wallTexture );
        const material = new this.THREE.MeshStandardMaterial( { map: texture } );
        const wall = new this.THREE.Mesh( geometry, material );
        wall.castShadow = true;
        wall.receiveShadow = true;
        wall.rotation.set(this.wallRotation.x, this.wallRotation.y, this.wallRotation.z);
        wall.position.set(this.position.x + this.wallPosition.x, this.position.y + this.wallPosition.y, this.position.z + this.wallPosition.z);
        
        return wall;
    }

    generateWindows(positions, dimensions){
        if(positions){
            let shape = new this.THREE.Shape();
            shape.moveTo(- this.size.x/2,- this.size.y/2);
            shape.lineTo(- this.size.x/2, this.size.y/2);
            shape.lineTo( this.size.x/2, this.size.y/2);
            shape.lineTo( this.size.x/2,- this.size.y/2);
            shape.lineTo(- this.size.x/2,- this.size.y/2); 
            positions.forEach((position, i) =>{
                let hole = new this.THREE.Path();
                position.x += this.position.x;
                position.y += this.position.y;
                hole.moveTo(position.x - dimensions[i].x, position.y - dimensions[i].y);
                hole.lineTo(position.x - dimensions[i].x, position.y + dimensions[i].y);
                hole.lineTo(position.x + dimensions[i].x, position.y + dimensions[i].y);
                hole.lineTo(position.x + dimensions[i].x, position.y - dimensions[i].y);
                hole.lineTo(position.x - dimensions[i].x, position.y - dimensions[i].y);
                shape.holes.push(hole);
            });
            let geometry = new this.THREE.ExtrudeBufferGeometry(shape, { depth: 0.2, bevelEnabled: false });
            this.wall.geometry.dispose();
            this.wall.geometry = geometry;
            this.wall.receiveShadow = true;
            this.wall.castShadow = true;
            console.log(this.wall);
        }
        this.scene.add( this.wall );
    }

    update(){        
    }
}