import React from "react";
import ReactDOM from "react-dom"

import "./style.css"

import HomePage from "./components/HomePage";
import UserPage from "./components/UserPage";
import Card from "./components/Card";

(globalThis as any).React = React;
(globalThis as any).ReactDOM = ReactDOM;
(globalThis as any).HomePage = HomePage;
(globalThis as any).UserPage = UserPage;
(globalThis as any).Card = Card;