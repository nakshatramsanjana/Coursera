import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingPage from "./components/BookingPage";
import Main from "./components/Main";

const dummyTimes = ["12:00", "13:00"];
const dummyDispatch = jest.fn();
const dummySubmitForm = jest.fn();

describe("App Components", () => {

  describe("Main Component", () => {
    test("renders welcome message and buttons", () => {
      render(
        <MemoryRouter>
          <Main />
        </MemoryRouter>
      );

      expect(screen.getByText(/Welcome to Little Lemon/i)).toBeInTheDocument();
      expect(screen.getByText(/Experience authentic Mediterranean flavors/i)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Book Your Table/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /View Menu/i })).toBeInTheDocument();
    });

    test("buttons are clickable", async () => {
      render(
        <MemoryRouter>
          <Main />
        </MemoryRouter>
      );

      const bookBtn = screen.getByRole("button", { name: /Book Your Table/i });
      const menuBtn = screen.getByRole("button", { name: /View Menu/i });

      await userEvent.click(bookBtn);
      await userEvent.click(menuBtn);

      expect(bookBtn).toBeEnabled();
      expect(menuBtn).toBeEnabled();
    });
  });

  describe("Header Component", () => {
    test("renders header title and navigation links", () => {
      render(
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      );

      expect(screen.getByText(/Little Lemon Restaurant/i)).toBeInTheDocument();
      expect(screen.getByText(/Home/i)).toBeInTheDocument();
      expect(screen.getByText(/Menu/i)).toBeInTheDocument();
      expect(screen.getByText(/About/i)).toBeInTheDocument();
      expect(screen.getByText(/Contact/i)).toBeInTheDocument();
    });
  });

  describe("Footer Component", () => {
    test("renders footer content", () => {
      render(<Footer />);
      expect(screen.getByText(/Little Lemon Restaurant/i)).toBeInTheDocument();
      expect(screen.getByText(/123 Main Street/i)).toBeInTheDocument();
      expect(screen.getByText(/Open Daily/i)).toBeInTheDocument();
      expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
    });
  });

  describe("BookingPage Component", () => {
    test("renders booking page with form fields", () => {
      render(
        <MemoryRouter>
          <BookingPage
            availableTimes={dummyTimes}
            dispatch={dummyDispatch}
            submitForm={dummySubmitForm}
          />
        </MemoryRouter>
      );

      expect(screen.getByText(/Reserve a Table/i)).toBeInTheDocument();
      expect(screen.getByText(/Please fill in the details below/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Mobile Number/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Choose date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Choose time/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
    });
  });
});
