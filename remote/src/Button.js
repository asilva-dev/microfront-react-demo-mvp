import React from "react";

const Button = ({ label = "Hello!", onClick, variant = "primary" }) => {
	return (
		<button
			className={`button button--${variant}`}
			onClick={onClick}
			type="button"
		>
			{label}
		</button>
	);
};

export default Button;
