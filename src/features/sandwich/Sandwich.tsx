import type { JSX } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addIngredient, clean } from "./sandwichSlice";
import styles from './Sandwich.module.css'

export  function Sandwich(): JSX.Element{

const sandwich = useAppSelector((state)=> state.sandwich.value);
const dispatch = useAppDispatch();

function handleAdd(ingredient:string):void {
dispatch(addIngredient(ingredient));
}
return(

<div>
    <h1>My Sandwich:</h1>
<img src="https://img.chefkoch-cdn.de/rezepte/1550601262213943/bilder/1035850/crop-240x300/clubsandwich.jpg" alt="" className={styles.image}/>
<h4 className={styles.title}>Added ingredients:</h4>
<p>{sandwich }</p>
<button type="button" onClick={()=> handleAdd("Bred 🍞 ")}>Add Bread 🍞 </button>
<button type="button" onClick={()=> handleAdd("Cheese 🧀 ")}>Add Cheese 🧀 </button>
<button type="button" onClick={()=> handleAdd("Bacon 🥓 ")}>Add Bacon 🥓 </button>
<button type="button" onClick={()=> handleAdd("Salad 🥦 ")}>Add Salad 🥦 </button>
<button type="button" onClick={()=> dispatch(clean())}>Eat now</button>
</div>
);


}
