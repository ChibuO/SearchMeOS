import React, { useState, useEffect, useImperativeHandle, useRef } from 'react';
import { FaSearch } from "react-icons/fa";
import { RiHome3Line } from "react-icons/ri";
import internetData from '../Resources/internetData.json';
import './Internet.css';

const videoSrc = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1&mute=1"

export const InternetApp = ({ ref, isMaximized }) => {
    const [inputText, setInputText] = useState("");
    const [src, setSrc] = useState('');
    const [savedSrc, setSavedSrc] = useState('');
    const [showHome, setShowHome] = useState(true);
    const [showWebsite, setShowWebsite] = useState(false);
    const [showBookmarks, setShowBookmarks] = useState(false);
    const [renderBookmarks, setRenderBookmarks] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [renderHistory, setRenderHistory] = useState(false);
    const bookmarksRef = useRef(null);
    const historyRef = useRef(null);

    useEffect(() => {
        if (isMaximized) {
            setSrc(savedSrc);
        } else {
            setSrc('');
        }
    }, [isMaximized]);

    // Close bookmarks and history when clicking outside of them
    useEffect(() => {
        const handlePointerDown = (event) => {
            if (!bookmarksRef.current?.contains(event.target)) {
                setShowBookmarks(false);
            }
            if (!historyRef.current?.contains(event.target)) {
                setShowHistory(false);
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, []);

    useImperativeHandle(ref, () => {
        return {
            clearWindow() {
                setInputText('');
                setShowBookmarks(false);
                setShowHistory(false);
                setRenderBookmarks(false);
                setRenderHistory(false);
                setShowHome(true);
                setShowWebsite(false);
                setSrc('');
                setSavedSrc('');
            }
        };
    }, []);

    const toggleBookmarks = () => {
        if (showBookmarks) {
            setShowBookmarks(false);
        } else {
            setRenderBookmarks(true);
            setShowBookmarks(true);
        }
    };

    const toggleHistory = () => {
        if (showHistory) {
            setShowHistory(false);
        } else {
            setRenderHistory(true);
            setShowHistory(true);
        }
    };

    const goHome = () => {
        setShowHome(true);
        setShowWebsite(false);
        setSrc('');
        setSavedSrc('');
    }

    const goToWebsite = (websiteSrc) => {
        setSrc(websiteSrc);
        setSavedSrc(websiteSrc);
        setShowWebsite(true);
        setShowHome(false);
        setInputText('');
    }

    return (
        <div className='internet-app'>
            <div className={`internet-app-inner` + (showWebsite ? ' website-container' : '')}>
                {showHome && (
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
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && inputText !== '') {
                                        goToWebsite(videoSrc);
                                    }
                                }}
                                onChange={(e) => setInputText(e.target.value)} />
                            <button className="internet-send" onClick={() => inputText !== '' && goToWebsite(videoSrc)}>{<FaSearch />}</button>
                        </div>
                    </div>
                )}
                {showWebsite && <Website src={src} />}
            </div>
            <RiHome3Line id="home-btn" onClick={goHome}/>
            <div id="bookmarks-div" ref={bookmarksRef}>
                <div className="internet-btn bookmark-btn" onClick={toggleBookmarks}>Bookmarks</div>
                {renderBookmarks && (
                    <div
                        id="bookmarks-btn-div"
                        className={showBookmarks ? 'bookmarks-slide-in' : 'bookmarks-slide-out'}
                        onAnimationEnd={(event) => {
                            if (event.target === event.currentTarget && !showBookmarks) {
                                setRenderBookmarks(false);
                            }
                        }}
                    >
                        {internetData.bookmarks.map((bookmark, index) => (
                            <div className="internet-btn bookmark-btn" key={index} onClick={() => {
                                goToWebsite(bookmark.src);
                            }}>
                                {bookmark.title}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div id='history-div' ref={historyRef}>
                {renderHistory && (
                    <div
                        id="history-btn-div"
                        className={showHistory ? 'history-slide-in' : 'history-slide-out'}
                        onAnimationEnd={(event) => {
                            if (event.target === event.currentTarget && !showHistory) {
                                setRenderHistory(false);
                            }
                        }}
                    >
                        {internetData.history.map((item, index) => (
                            <div className="internet-btn history-btn" key={index} onClick={() => {
                                goToWebsite(item.src);
                            }}>
                                {item.title}
                            </div>
                        ))}
                    </div>
                )}
                <div className="internet-btn history-btn" onClick={toggleHistory}>History</div>
            </div>
        </div>
    );
};


const Website = ({ src }) => {
    return (
        <>
        {src && <iframe style={{border: "none"}} id="internet-video" src={src} title="Got Ya"></iframe>}
        </>
    );
}