import type {Position} from "../types"

export class Fish {

    positionx: number;
    positiony: number;

    constructor({x, y} : Position) {
            this.positionx = x;
            this.positiony = y;
        
    }
}