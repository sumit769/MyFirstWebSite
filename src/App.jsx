import './App.css'
function App() {

    const style = {
        width: 100,
        backgroundColor: "white",
        borderRadius: 30,
        border: "3px solid black",
        padding: 15,




    }

    function PostComponent({name}) {
        return (
            
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
                <div style={{color:"yellow"}}>{name}</div>
                <div >
                    <div>
                        <div style={{ display: "flex" ,gap:20}}>
                            <div style={style} >
                                <img
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ0gTn1wCpYiKG-_ZsaIfblNzrKwWBtZBpFRMQHpbMH0xoRSCKORvjGPo&s"
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 20

                                    }}
                                />
                                <b>
                                    Pokemon
                                </b>
                                <div>episode 1</div>
                            </div>

                            <div style={style}>
                                <img
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH6QDhCamd1YEMT36frYMBxSrrjh3CNj1tkg&s"
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 20,

                                    }}
                                />
                                <b>
                                    Pokemon
                                </b>
                                <div>episode 2</div>

                            </div>


                            <div style={style}>

                                <img
                                    src="https://pbs.twimg.com/profile_images/1946044492936613889/aGq4KO0n_400x400.jpg"
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 20,

                                    }}
                                />
                                <b>
                                    Pokemon
                                </b>
                                <div>episode 3</div>

                            </div>

                            <div style={style}>
                                <img
                                    src="https://in.portal-pokemon.com/play/resources/pokedex/img/pm/cf47f9fac4ed3037ff2a8ea83204e32aff8fb5f3.png"
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 20,

                                    }}
                                />
                                <b>
                                    Pokemon
                                </b>
                                <div>episode 4</div>

                            </div>

                            < div style={style}>
                                <img
                                    src="https://img.redbull.com/images/c_fill,g_auto,w_450,h_600/q_auto,f_auto/redbullcom/2016/01/27/1331773363728_2/ash-and-company"
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 20,

                                    }}
                                />
                                <b>
                                    Pokemon
                                </b>
                                <div>episode 5</div>

                            </div>

                        </div>




                    </div>



                    <br></br>
                    <div style={{ color: "orange", display: "flex", justifyContent: "center" }}>
                        Ye web site shlok baby ke liya hai
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                    <img src="https://m.media-amazon.com/images/M/MV5BMzE0ZDU1MzQtNTNlYS00YjNlLWE2ODktZmFmNDYzMTBlZTBmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
                        style={{
                            width: 500,
                            height: 500
                        }}
                    ></img>
                </div>


            </div>
        )
    }



    return (
        <div style={{ backgroundColor: "black", height: "100vh" }}>
            <h2 style={{ color: "yellow", display: "flex", justifyContent: "center" }}>Hi poke fans</h2>
            <PostComponent name={
                "sumit_yadav"
            } />
        </div>
    )
}

export default App
