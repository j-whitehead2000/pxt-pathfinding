namespace spritePathfinding {

    //% block="sprite $enemy pathfind $target speed $speed"
    export function spritePathfinder(
        enemy: Sprite,
        target: Sprite,
        speed: number
    ) {

        game.onUpdateInterval(500, function () {

            let start = enemy.tilemapLocation()
            let goal = target.tilemapLocation()

            let path = scene.aStar(start, goal)
            scene.followPath(enemy, path)
        })
    }
}
