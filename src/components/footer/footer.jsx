
import { FaLinkedin } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";



const Footer =()=> {

    const links = [
        {
            id: 1,
            link: "https://github.com/temirlantlekeyev",
            icon: <FaGithub />
        },
        {
            id: 2,
            link: "https://www.linkedin.com/in/temirlan-tlekeyev-735691218/",
            icon:<FaLinkedin />
        },
        {
            id: 3,
            link: "https://t.me/temirlan_tlk",
            icon: <FaTelegram />
        },{
            id: 4,
            link: "https://github.com/temirlantlekeyev",
            icon: <FaInstagram />
        }
        
    ]

    return (
        <>
        <div style={{backgroundColor: "black", color: "white"}}>
        Contact
        {links.map((i)=> {
            return <a 
            style={{color: "white"}}
            key={i.id}
            href={i.link}
            target="_blank"
            >{i.icon}</a>
        })}
        </div>
        </>
    )
}

export default Footer