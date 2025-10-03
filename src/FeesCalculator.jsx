import React, { useState } from "react"

function FeesCalculator(){
    const[tuitionFee, setTuitionFee] = useState(0);
    const [standard, setStandard] = useState("");
    const [paymentDate, setPaymentDate] = useState("");
    const [lastDate, setLastDate] = useState("");

    const [hostelFee, setHostelFee] = useState(0);
    const [dressFee, setDressFee] = useState(0);
    const [activityFee, setActivityFee] = useState(0);
    const [totalFee, setTotalFee] = useState(0);
    const [discount, setDiscount] = useState(0);
    const [discountedTotal, setDiscountedTotal] = useState(0);

    const [fine, setFine] = useState(0);
    const [finalTotal, setFinalTotal] = useState(0);

    // Function to calculate fees
    const calculateFees = () => {
    let actFee = tuitionFee * 0.1;
    let hFee = 0,
      dFee = 0;

    if (standard >= 1 && standard <= 3) {
      dFee = 3000;
      hFee = 5000;
    } else if (standard >= 4 && standard <= 6) {
      dFee = 5000;
      hFee = 8000;
    } else {
      dFee = 10000;
      hFee = 10000;
    }

    let total = Number(tuitionFee) + hFee + dFee + actFee;

    setHostelFee(hFee);
    setDressFee(dFee);
    setActivityFee(actFee);
    setTotalFee(total);
  };

  // Function for discount
  const checkDiscount = () => {
    let percentage = 0;
    if (totalFee >= 1000 && totalFee <= 4000) percentage = 5;
    else if (totalFee >= 4001 && totalFee <= 6000) percentage = 12;
    else if (totalFee >= 6001 && totalFee <= 8000) percentage = 17;
    else if (totalFee >= 8001 && totalFee <= 40000) percentage = 21;

    let disAmount = (percentage / 100) * totalFee;
    let afterDiscount = totalFee - disAmount;

    setDiscount(disAmount);
    setDiscountedTotal(afterDiscount);
  
  
  };

  const checkPayment = () => {
    if (!paymentDate || !lastDate) {
      alert("Please select both dates");
      return;
    }

    let d1 = new Date(lastDate);
    let d2 = new Date(paymentDate);

    if (d2 < d1) {
      alert("Payment date should be after Last date of payment!");
      return;
    }

    let diffDays = Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));

    let finePercentage = 0;
    if (diffDays < 30) finePercentage = 6;
    else if (diffDays >= 31 && diffDays <= 60) finePercentage = 12;
    else if (diffDays > 60) finePercentage = 21;

    let fineAmount = (finePercentage / 100) * discountedTotal;
    let final = discountedTotal + fineAmount;

    setFine(fineAmount);
    setFinalTotal(final);
  };

  return(
    <div>
        <h2>Fees Bill Calculator</h2>

      <label>Tuition Fee: </label>
      <input
        type="number"
        value={tuitionFee}
        onChange={(e) => setTuitionFee(e.target.value)}
      />
      <br />

      <label>Standard: </label>
      <input
        type="number"
        value={standard}
        onChange={(e) => setStandard(e.target.value)}
      />
      <br />
      <button onClick={calculateFees}>Calculate Fees</button>

      <h3>Fee Details</h3>
      <p>Hostel Fee: {hostelFee}</p>
      <p>Dress Fee: {dressFee}</p>
      <p>Activity Fee: {activityFee}</p>
      <p>Total Fee: {totalFee}</p>

      <button onClick={checkDiscount}>Check Discount</button>
      <h3>Discount Details</h3>
      <p>Discount: {discount}</p>
      <p>Total After Discount: {discountedTotal}</p>

      <button onClick={checkPayment}>Check Payment</button>
      <h3>Payment Details</h3>
      <p>Fine: {fine}</p>
      <p>Final Total to be Paid: {finalTotal}</p>
    </div>
  )
}
export default FeesCalculator;