import React from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

export default function App() {
	const [dice, setDice] = React.useState(generateAllNewDice);
	const gameWon =
		dice.every((die) => die.isHeld) &&
		dice.every((die) => die.value === dice[0].value);

	const buttonRef = React.useRef(null);

	React.useEffect(() => {
		buttonRef.current.focus();
	}, [gameWon]);

	function generateAllNewDice() {
		console.log("I'm active");
		const allNewDice = [];

		for (let i = 1; i <= 10; i++) {
			const newNumber = {
				value: Math.floor(Math.random() * 6) + 1,
				isHeld: false,
				id: nanoid(),
			};

			allNewDice.push(newNumber);
		}

		return allNewDice;
	}

	function rollDice() {
		if (!gameWon) {
			setDice((prevDice) =>
				prevDice.map((die) =>
					die.isHeld
						? die
						: {
								...die,
								value:
									Math.floor(
										Math.random() *
											6
									) + 1,
						  }
				)
			);
		} else {
			setDice(generateAllNewDice);
		}
	}

	function hold(id) {
		setDice((prevDice) => {
			return prevDice.map((die) => {
				if (die.id === id) {
					return { ...die, isHeld: !die.isHeld };
				} else {
					return { ...die };
				}
			});
		});
	}

	const dieElements = dice.map((element) => (
		<Die
			key={element.id}
			{...element}
			hold={() => hold(element.id)}
		/>
	));

	return (
		<>
			<main>
				{gameWon && <Confetti />}
				<h2>Tenzies</h2>
				<p>
					Roll until all dice are the same. Click
					each die to freeze it at its current
					value between rolls.
				</p>
				<div className="dice-container">
					{dieElements}
				</div>
				<button ref={buttonRef} onClick={rollDice}>
					{gameWon ? "New Game" : "Roll"}
				</button>
			</main>
		</>
	);
}
