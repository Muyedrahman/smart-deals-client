import React from 'react';
import LatestProduts from '../latestProduts/LatestProduts';



const latestProdutsPromise = fetch("http://localhost:3000/latest-products").then(res => res.json());

const Home = () => {
    return (
      <div>
        <h3 className="bg-primary">This home</h3>
        <LatestProduts
          latestProdutsPromise={latestProdutsPromise}
        ></LatestProduts>
      </div>
    );
};

export default Home;