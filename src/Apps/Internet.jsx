import React, { useState, useEffect, useImperativeHandle } from 'react';
import { FaSearch } from "react-icons/fa";
import './Internet.css';

const videoSrc = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1&mute=1"

export const InternetApp = ({ ref, isMaximized }) => {
    const [inputText, setInputText] = useState("");
    const [src, setSrc] = useState('');

    useEffect(() => {
        if (isMaximized) {
            setSrc(videoSrc);
        } else {
            setSrc('');
        }
    }, [isMaximized]);

    useImperativeHandle(ref, () => {
        return {
            clearWindow() {
                setSrc('');
            }
        };
    }, []);

    return (
        // <div className="internet-app">
        //     {src && <iframe style={{border: "none"}} id="internet-video" src={src} title="Got Ya"></iframe>}
        // </div>
        <div className='internet-app'>
            {/* <div className='internet-app-inner'> */}
                <div id="internet-search-div">
                <h3 id="internet-title" className="secondary-font">E-Web</h3>
                <div className='internet-input-div'>
                    <input
                        className='chat-font-reg'
                        type="text"
                        autoFocus
                        placeholder="Traverse the web..."
                        value={inputText}
                        id="internet-input"
                        onChange={(e) => setInputText(e.target.value)} />
                    <button className="internet-send" onClick={() => setInputText("")}>{<FaSearch />}</button>
                </div>
                </div>
                <div className="home-btn-div">
                    <div className="internet-btn home-btn">Home</div>
                </div>
                <div id="bookmarks-div">
                    <div className="internet-btn bookmark-btn">Bookmarks</div>
                </div>
                <div className='history-div'>
                    <div className="internet-btn history-btn">History</div>
                </div>
            {/* </div> */}
        </div>
    );
};
