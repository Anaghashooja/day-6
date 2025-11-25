import React from "react";

function Files() {
    function identity<T>(value:T ): T {return value;
        
    }
    console.log(identity<string>("Hello World"));
    console.log(identity<number>(42));
    function wrapinArray<T>(item:T):[T] {return [item];}
    console.log(wrapinArray<string>("Hello"));
    console.log(wrapinArray<number>(100));
        
    
    return (
        <div>
            <h1>Generic Function Example</h1>
            <p>Check the console for output.</p>
        </div>
    );
}
export default Files;