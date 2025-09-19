import { Component } from "react";

export class ImagesComponent extends Component {
        constructor() {
        super();
        this.state = {
            image : [
                {
                    imgUrl: "../images/img9.jpg",
                    title:"React Concepts 1"
                },
                {
                    imgUrl: "../images/img2.png",
                    title:"React Concepts 2"
                },
                {
                    imgUrl: "../images/img3.png",
                    title:"React Concepts 3"
                },
                {
                    imgUrl: "../images/img4.webp",
                    title:"React Concepts 4"
                },
                {
                    imgUrl: "../images/img5.png",
                    title:"React Concepts 5"
                },
                {
                    imgUrl: "../images/img6.png",
                    title:"React Concepts 6"
                },
                {
                    imgUrl: "../images/img7.png",
                    title:"React Concepts 7"
                },
                {
                    imgUrl: "../images/img8.webp",
                    title:"React Concepts 8"
                },
                {
                    imgUrl: "../images/img1.png",
                    title:"React Concepts 9"
                },
                {
                    imgUrl: "../images/img10.webp",
                    title:"React Concepts 10"
                },
                {
                    imgUrl: "../images/img11.png",
                    title:"React Concepts 11"
                },
                {
                    imgUrl: "../images/img12.png",
                    title:"React Concepts 12"
                },
                {
                    imgUrl: "../images/img13.png",
                    title:"React Concepts 13"
                },
                {
                    imgUrl: "../images/img14.jpg",
                    title:"React Concepts 14"
                },
                {
                    imgUrl: "../images/img15.webp",
                    title:"React Concepts 15"
                }
            ]

            }
    }

    render() {
        const titleStyle = {
            textAlign : 'center',
            fontWeight: 'Bold'
        };
        const flexStyle = {
            display: 'flex', 
            flexFlow: 'column', 
            margin: '10px 30px',
            border: '1px solid #4d77df', 
            borderRadius: '12px', 
            padding: '10px'
        };
        return(
            <div>
                <h1 style={{textAlign:'center'}}>Array of Images</h1>
                <div style={{display: 'flex', flexWrap: 'wrap'}}>
                    {this.state.image.length !=0 ? (
                        this.state.image.map((value,index) => {
                        return <div key = {index} style={flexStyle}>
                                <span style={titleStyle}>{value.title}</span>
                                <img src={value.imgUrl} width={400} height={300}/>
                            </div>
                        })
                    ) : (
                            <p>No images to display</p>
                        )}
                </div>
            </div>
        )
    }
}