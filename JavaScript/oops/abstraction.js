/* what's Abstraction 
abstraction : it is the mechnanism of hiding the complex implementations details and exposing the only essential features to the

= There's no special keyword for abstract class in javascript. we use # keyword to make things private and hide from outside.

*/


class CoffeeMachine{

    #boilingMilk(){
        console.log("Boiling Milk....")
    }

    #boilingWater(){
        console.log("Boiling Water....")
    }

    #coffeeShots(){
        console.log("Adding Coffee shots....")
    }

    #addingSugar(){
        console.log("Adding Sugar...")
    }


    makeExpresso (){

        this.#coffeeShots();
        this.#boilingWater();
        console.log("Expesso is Ready........")

    }

    makeLatteCoffee(){

        this.#coffeeShots();
        this.#addingSugar();
        this.#boilingWater();
         

    }


}

const officeCafeteriaMachine = new CoffeeMachine()

officeCafeteriaMachine.makeExpresso();
officeCafeteriaMachine.makeLatteCoffee();