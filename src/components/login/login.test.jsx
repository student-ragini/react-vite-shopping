import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Login } from "./login";

test('Title Test',()=>{
    render(<Login />);

    var title = screen.getByTestId('title');
    expect(title).toHaveTextContent(/Customer Login/);
})

test('Forgot Password Link Test', ()=>{
     render(<Login />);

     var link = screen.getByText(/Forgot Password/);
     expect(link).toBeInTheDocument();
     expect(link).toHaveAttribute('href', '/forgot-password');
})