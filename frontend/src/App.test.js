import React from "react";
import { render, screen, wait } from "@testing-library/react";
import { Provider } from "react-redux";
import axios from "axios";
import App from "./App";
import store from "./store";

jest.mock("axios");

test("renders the storefront shell", async () => {
    window.scrollTo = jest.fn();
    axios.get.mockResolvedValue({ data: [] });

    render(
        <Provider store={store}>
            <App />
        </Provider>
    );

    expect(screen.getByText(/Origami/i)).toBeInTheDocument();

    await wait(() =>
        expect(axios.get).toHaveBeenCalledWith("/api/products")
    );
});
