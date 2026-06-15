import Particle from "../../components/Particle";
import { generateExpenseAdvice } from "../../services/geminiService";
import PieChart from "../../components/PieChart";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import { useNavigate } from "react-router-dom";
import { Button, Modal, Form, Container } from "react-bootstrap";
// import loading from "../../assets/loader.gif";
import "./home.css";
import { addTransaction, getTransactions } from "../../utils/ApiRequest";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Spinner from "../../components/Spinner";
import TableData from "./TableData";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import BarChartIcon from "@mui/icons-material/BarChart";
import Analytics from "./Analytics";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Home = () => {
  const navigate = useNavigate();

  const toastOptions = {
    position: "bottom-right",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: true,
    progress: undefined,
    theme: "dark",
  };
  const [cUser, setcUser] = useState();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [frequency, setFrequency] = useState("7");
  const [type, setType] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [view, setView] = useState("table");
  const [aiAdvice, setAiAdvice] = useState("");
const [aiLoading, setAiLoading] = useState(false);
const [darkMode, setDarkMode] = useState(
  JSON.parse(localStorage.getItem("darkMode")) ?? true
);

  const handleStartChange = (date) => {
    setStartDate(date);
  };

  const handleEndChange = (date) => {
    setEndDate(date);
  };

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    const avatarFunc = async () => {
      if (localStorage.getItem("user")) {
        const user = JSON.parse(localStorage.getItem("user"));
        console.log(user);

        if (user.isAvatarImageSet === false || user.avatarImage === "") {
          navigate("/setAvatar");
        }
        setcUser(user);
        setRefresh(true);
      } else {
        navigate("/login");
      }
    };

    avatarFunc();
  }, [navigate]);

  const [values, setValues] = useState({
    title: "",
    amount: "",
    description: "",
    category: "",
    date: "",
    transactionType: "",
  });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleChangeFrequency = (e) => {
    setFrequency(e.target.value);
  };

  const handleSetType = (e) => {
    setType(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, amount, description, category, date, transactionType } =
      values;

    if (
      !title ||
      !amount ||
      !description ||
      !category ||
      !date ||
      !transactionType
    ) {
      toast.error("Please enter all the fields", toastOptions);
    }
    setLoading(true);

    const { data } = await axios.post(addTransaction, {
      title: title,
      amount: amount,
      description: description,
      category: category,
      date: date,
      transactionType: transactionType,
      userId: cUser._id,
    });

    if (data.success === true) {
      toast.success(data.message, toastOptions);
      handleClose();
      setRefresh(!refresh);
    } else {
      toast.error(data.message, toastOptions);
    }

    setLoading(false);
  };
  const downloadPDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Expense Report", 14, 20);

  const totalExpense = transactions
    .filter((t) => t.transactionType === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalIncome = transactions
    .filter((t) => t.transactionType === "credit")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  doc.setFontSize(12);
  doc.text(`Total Income: ₹${totalIncome}`, 14, 35);
  doc.text(`Total Expense: ₹${totalExpense}`, 14, 45);

  const tableData = transactions.map((t) => [
    t.date,
    t.title,
    t.amount,
    t.category,
    t.transactionType,
  ]);

  autoTable(doc, {
    head: [["Date", "Title", "Amount", "Category", "Type"]],
    body: tableData,
    startY: 55,
  });

  doc.save("Expense_Report.pdf");
};

const handleGenerateAdvice = async () => {
  try {
    setAiLoading(true);

    const advice = await generateExpenseAdvice(transactions);

    setAiAdvice(advice);

    setAiLoading(false);
  } catch (error) {
    console.log(error);
    setAiLoading(false);
  }
};

  const handleReset = () => {
    setType("all");
    setStartDate(null);
    setEndDate(null);
    setFrequency("7");
  };


  


  useEffect(() => {

    const fetchAllTransactions = async () => {
      try {
        setLoading(true);
        console.log(cUser._id, frequency, startDate, endDate, type);
        const { data } = await axios.post(getTransactions, {
          userId: cUser._id,
          frequency: frequency,
          startDate: startDate,
          endDate: endDate,
          type: type,
        });
        console.log(data);
  
        setTransactions(data.transactions);
  
        setLoading(false);
      } catch (err) {
        // toast.error("Error please Try again...", toastOptions);
        setLoading(false);
      }
    };

    fetchAllTransactions();
  }, [refresh, frequency, endDate, type, startDate]);

  const handleTableClick = (e) => {
    setView("table");
  };

  const handleChartClick = (e) => {
    setView("chart");
  };

  const toggleTheme = () => {
  setDarkMode(!darkMode);
};

  return (
    <>
<Header />

<div
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: -1
  }}
>
  <Particle />
</div>

      {loading ? (
        <>
          <Spinner />
        </>
      ) : (
        <>
<Container
  fluid
  style={{
    marginTop: "-15px"
  }}
  style={{
    position: "relative",
    zIndex: 2,
    backgroundColor: darkMode ? "#000" : "#f5f5f5",
    color: darkMode ? "#fff" : "#000",
minHeight: "calc(100vh - 80px)",
padding: "20px 40px",
borderRadius: "10px",
marginTop: "10px",
  }}
>
  <div
  style={{
backgroundColor: "transparent",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
  }}
>
  <h2
    style={{
      color: darkMode ? "#ffffff" : "#000000",
      marginBottom: "10px",
    }}
  >
    Hello, {cUser?.name} 👋
  </h2>

  <p
    style={{
      color: darkMode ? "#d3d3d3" : "#555",
      marginBottom: "0",
    }}
  >
    Track your expenses smartly and improve your financial health.
  </p>
</div>
            <div className="filterRow">
              <div className="text-white">
                <Form.Group className="mb-3" controlId="formSelectFrequency">
                  <Form.Label>Select Frequency</Form.Label>
                  <Form.Select
                    name="frequency"
                    value={frequency}
                    onChange={handleChangeFrequency}
                  >
                    <option value="7">Last Week</option>
                    <option value="30">Last Month</option>
                    <option value="365">Last Year</option>
                    <option value="custom">Custom</option>
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="text-white type">
                <Form.Group className="mb-3" controlId="formSelectFrequency">
                  <Form.Label>Type</Form.Label>
                  <Form.Select
                    name="type"
                    value={type}
                    onChange={handleSetType}
                  >
                    <option value="all">All</option>
                    <option value="expense">Expense</option>
                    <option value="credit">Earned</option>
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="text-white iconBtnBox">
                <FormatListBulletedIcon
                  sx={{ cursor: "pointer" }}
                  onClick={handleTableClick}
                  className={`${
                    view === "table" ? "iconActive" : "iconDeactive"
                  }`}
                />
                <BarChartIcon
                  sx={{ cursor: "pointer" }}
                  onClick={handleChartClick}
                  className={`${
                    view === "chart" ? "iconActive" : "iconDeactive"
                  }`}
                />
              </div>

              <Button
  variant={darkMode ? "light" : "dark"}
  onClick={toggleTheme}
  style={{ marginRight: "10px" }}
>
  {darkMode ? "☀ Light" : "🌙 Dark"}
</Button>

              <div>
                <Button onClick={handleShow} className="addNew">
                  Add New
                </Button>
                <Button onClick={handleShow} className="mobileBtn">
                  +
                </Button>
                <Modal show={show} onHide={handleClose} centered>
                  <Modal.Header closeButton>
                    <Modal.Title>Add Transaction Details</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form>
                      <Form.Group className="mb-3" controlId="formName">
                        <Form.Label>Title</Form.Label>
                        <Form.Control
                          name="title"
                          type="text"
                          placeholder="Enter Transaction Name"
                          value={values.name}
                          onChange={handleChange}
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formAmount">
                        <Form.Label>Amount</Form.Label>
                        <Form.Control
                          name="amount"
                          type="number"
                          placeholder="Enter your Amount"
                          value={values.amount}
                          onChange={handleChange}
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formSelect">
                        <Form.Label>Category</Form.Label>
                        <Form.Select
                          name="category"
                          value={values.category}
                          onChange={handleChange}
                        >
                          <option value="">Choose...</option>
                          <option value="Groceries">Groceries</option>
                          <option value="Rent">Rent</option>
                          <option value="Salary">Salary</option>
                          <option value="Tip">Tip</option>
                          <option value="Food">Food</option>
                          <option value="Medical">Medical</option>
                          <option value="Utilities">Utilities</option>
                          <option value="Entertainment">Entertainment</option>
                          <option value="Transportation">Transportation</option>
                          <option value="Other">Other</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formDescription">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                          type="text"
                          name="description"
                          placeholder="Enter Description"
                          value={values.description}
                          onChange={handleChange}
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formSelect1">
                        <Form.Label>Transaction Type</Form.Label>
                        <Form.Select
                          name="transactionType"
                          value={values.transactionType}
                          onChange={handleChange}
                        >
                          <option value="">Choose...</option>
                          <option value="credit">Credit</option>
                          <option value="expense">Expense</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formDate">
                        <Form.Label>Date</Form.Label>
                        <Form.Control
                          type="date"
                          name="date"
                          value={values.date}
                          onChange={handleChange}
                        />
                      </Form.Group>

                      {/* Add more form inputs as needed */}
                    </Form>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                      Close
                    </Button>
                    <Button variant="primary" onClick={handleSubmit}>
                      Submit
                    </Button>
                  </Modal.Footer>
                </Modal>
              </div>
            </div>
            <br style={{ color: "white" }}></br>

            {frequency === "custom" ? (
              <>
                <div className="date">
                  <div className="form-group">
                    <label htmlFor="startDate" className="text-white">
                      Start Date:
                    </label>
                    <div>
                      <DatePicker
                        selected={startDate}
                        onChange={handleStartChange}
                        selectsStart
                        startDate={startDate}
                        endDate={endDate}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="endDate" className="text-white">
                      End Date:
                    </label>
                    <div>
                      <DatePicker
                        selected={endDate}
                        onChange={handleEndChange}
                        selectsEnd
                        startDate={startDate}
                        endDate={endDate}
                        minDate={startDate}
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <></>
            )}

<div className="containerBtn">
  <Button variant="primary" onClick={handleReset}>
    Reset Filter
  </Button>

  <Button
    variant="success"
    onClick={downloadPDF}
    style={{ marginLeft: "10px" }}
  >
    Download Report
  </Button>

  <Button
    variant="warning"
    onClick={handleGenerateAdvice}
    style={{ marginLeft: "10px" }}
  >
    {aiLoading ? "Generating..." : "🤖 AI Advice"}
  </Button>
</div>
{aiAdvice && (
  <div
    style={{
      background: darkMode ? "#1f1f1f" : "#ffffff",
      color: darkMode ? "#ffffff" : "#000000",
      padding: "20px",
      borderRadius: "12px",
      marginTop: "20px",
      marginBottom: "20px",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
      whiteSpace: "pre-wrap",
    }}
  >
    <h4>🤖 AI Financial Advisor</h4>

    <p>{aiAdvice}</p>
  </div>
)}


            {view === "table" ? (
  <>
<TableData
  data={transactions}
  user={cUser}
  darkMode={darkMode}
/>

    <PieChart transactions={transactions} />
  </>
) : (
  <>
<Analytics
  transactions={transactions}
  user={cUser}
  darkMode={darkMode}
/>

    <PieChart transactions={transactions} />
  </>
)}



            <ToastContainer />
          </Container>
        </>
      )}
    </>
  );
};

export default Home;
