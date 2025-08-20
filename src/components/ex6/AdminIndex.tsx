import { Footer } from "./Footer";
import { Header } from "./Header";
import { Main } from "./Main";
import { Menu } from "./Menu";

const ADminIndex = ()=>{
    return <div style={{ display: "flex", flexDirection: "column", height: "100vh", width: "230vh" }}>
        <Header/>
        <div style={{ display: 'flex', flex: 1 }}>
            <Menu/>
            <Main/>
        </div>
        <Footer/>
    </div>;
}
export default ADminIndex;