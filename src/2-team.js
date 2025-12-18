// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
    constructor(name, position, jerseyNumber){
        this.name = name
        this.position = position
        this.jerseyNumber = jerseyNumber
    }
}

class Team {
    constructor(name){
       this.name = name
       this.starters = []
       this.bench = []
    }
    addBenchPlayer(player){
        this.bench.push(player)
    }
    getPlayerCount(){
        return this.starters.length + this.bench.length
    }
    moveToStarters(playerName){
        const findPlayer = this.bench.find((player) => player.name === playerName)
        if (findPlayer === undefined){
                return false
            } else {
                 this.bench = this.bench.filter(player => player.name !== playerName);
                 this.starters.push(findPlayer)
            return true
            }
        }
        moveToBench(playerName){
            const findPlayer = this.starters.find((player) => player.name === playerName);
            if (findPlayer === undefined){
                return false
            } else {
                this.starters = this.starters.filter((player) => player.name !== playerName);
                this.bench.push(findPlayer)
                return true
            }
        }
    }


module.exports = { Player, Team };



