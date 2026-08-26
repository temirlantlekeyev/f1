import React from "react";
import { SiF1 } from "react-icons/si";

const Header = ()=> {

    const navigation = 
        [
            {
            key: 1,
            name: "Home",
            href: ""
            },
            {
            key: 2,
            name: "Teams",
            },
            {
            key: 3,
            name: "Drivers",
            },
            {
            key: 4,
            name: "Circuits",
            },
            {
            key: 5,
            name: "Standings",
            },
            {
            key: 6,
            name: "Results",
            },
            {
            key: 7,
            name: "Contact",
            },

        ]


        console.log(navigation.map((i)=> i.name))
    return (
        <div style={{display: "flex", backgroundColor: "black", color: "white"}}>
        <div>
        <SiF1 style={{ fontSize: "80px", color: "red"}} ></SiF1>
        </div>
        <div style={{display: "flex", flexDirection: "row", justifyContent: "center", alignContent: "center"}}>
        {navigation.map((i)=> {
            return (
                <div style={{display: "flex", justifyContent: "center", alignItems: "center"}}>
                    <ul key={i.key} style={{listStyleType: "none", display: "flex", justifyContent: "center", alignItems: "center"}}>
                        <li style={{margin: "10px"}}>{i.name}</li>
                    </ul>
                </div>
            )
        })}
        </div>
        </div>
    )
}

export default Header