import { Room } from "./Room.js";

export class House{
    constructor(scene, THREE, position){
        this.scene = scene;
        this.THREE = THREE;
        this.position = position;
        this.positions = [
            new this.THREE.Vector3(0,0,0).add(this.position),
            new this.THREE.Vector3(-10,0,0).add(this.position)
        ];
        this.roomTextures = [
            [
                {
                    wall: './TEXTURES/PlasterWall1.png',
                    floor: './TEXTURES/oldPlanks.jpg',
                    ceiling: './TEXTURES/Ceiling.jpg'
                }
            ],
            [
                {
                    wall: './TEXTURES/PlasterWall.png',
                    floor: './TEXTURES/oldPlanks.jpg',                    
                    ceiling: './TEXTURES/Ceiling.jpg'
                }
            ]
        ];
        this.wallsToDraw = [
            [
                {
                    left: true,
                    right: true,
                    back: true,
                    front: true
                }
            ],
            [
                {
                    left: false,
                    right: true,
                    back: true,
                    front: true
                }
            ]
        ]
        this.windowsParams = [
            [
                [//define windows for room
                    /*[ //define windows position from center of the wall
                        new THREE.Vector2(0,-0.5),
                    ],
                    [ //define size for each window
                        new THREE.Vector2(0.8,1.5),
                    ]*/
                ],
                [
                    [ //define windows position from center of the wall
                        new THREE.Vector2(-3,-0.5,0),
                    ],
                    [ //define size for each window
                        new THREE.Vector2(0.8,1.5),
                    ]
                ],
                [
                    
                ],
                [
                    
                ],
            ],
            [
                [
        
                ],
                [
        
                ],
                [
        
                ],
                [
        
                ],
            ]
        ];
        this.rooms = this.generateRooms();
    }

    generateRooms(){
        let rooms = [
            new Room(this.scene, this.THREE, new this.THREE.Vector3(10,4,10), this.positions[0], this.wallsToDraw[0], this.roomTextures[0], this.windowsParams[0]),
            new Room(this.scene, this.THREE, new this.THREE.Vector3(10,4,10), this.positions[1], this.wallsToDraw[1], this.roomTextures[1], this.windowsParams[1])
        ]
        
        return rooms;
    }

    update(){
    }
}