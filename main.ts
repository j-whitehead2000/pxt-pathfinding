namespace smartpath {

    //% block="sprite $enemy pathfind-follow $target speed $speed"
    export function pathfindFollow(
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
