import React from "react";
import Card from "./components/Card.jsx";
import {products} from "./Data.js";

export default function App() {
    return (<div className="grid grid-cols-4 gap-4">
            {products.map((product) => {
                return <Card
                    productTitle={product.productTitle}
                    productDescription={product.productDescription}
                    imageURL={product.imageURL}
                    altText={product.altText}
                    key={product.productTitle}
                />;

            })}
        </div>

    );
}
