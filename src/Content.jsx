import React from "react";
import NavBar from "./NavBar";
import "./App.css";
import cat from './assets/image.png'

function Content() {
  return (
    <div id="main-body">
      <NavBar />
      <div id="inner-body">
        <div id="inner-body-in">
          <h1>WELCOME TO MY WORLD,</h1>
          <h1>WHERE I CREATE</h1>
          <h1>BEAUTYFUL THINGS</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rem
            officia, laudantium provident eligendi obcaecati minima et nemo
            consequatur similique, ratione, quo sequi? Corrupti iusto ipsam
            beatae numquam nam ducimus recusandae.
          </p>
          <button>Find out more</button>
        </div>
           <img src={cat} alt="cat photo" width={300} height={200} />
      </div>
      <div id="second-div">
         <img src={cat} alt="cat photo" width={300} height={200} />
        <div id="second-inner">
          <h1>ABOUT ME</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor quo
            dolores adipisci neque. Iure debitis exercitationem consequuntur
            fuga officia sapiente dolor distinctio autem eligendi maiores vitae,
            ducimus nisi aliquam voluptatem.Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor quo
            dolores adipisci neque. Iure debitis exercitationem consequuntur
            fuga officia sapiente dolor distinctio autem eligendi maiores vitae,
            ducimus nisi aliquam voluptatem.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Content;
