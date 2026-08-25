import React from "react";
import product from "./product";

function Price() {
  return <h3>₦{product.price.toLocaleString()}</h3>;
}

export default Price;