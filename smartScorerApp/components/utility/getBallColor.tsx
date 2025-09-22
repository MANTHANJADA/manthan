export default function getBallColor(ball,wdBall,noBall,live) {
  let run,
    bgColor,
    breakLine,
    textColor = "#000",
    is_wd_run_wicket = false;
    // console.log(ball);
    
  if (ball?.totalRuns == "W") {
    if (ball.deliveryType == "wideBall") {
      is_wd_run_wicket = true;
      breakLine = true;
      run = `1 ${ball.totalRuns}`;
      bgColor = "#FF011E";
      textColor = "#fff";
    } else {
      run = "W";
      bgColor = "#FF011E";
      textColor = "#fff";
    }
  } else if (ball?.deliveryType && ball.deliveryType != "fair") {
    breakLine = true;
    if (ball.deliveryType == "wideBall") {
      run = `${ball.totalRuns} wd`;
      // console.log("ball",ball);
      // if (live === true) {
      //   console.log(wdBall);
      //   run = `${wdBall} wd`;
      // } else {
        // console.log(wdBall);
        // run = `${ball.totalRuns - wdBall} wd`;
      // }
    } else if (ball.deliveryType == "noBall") {
      run = `${ball.totalRuns} nb`;
    } else if (ball.deliveryType == "bye") {
      run = `${ball?.totalRuns} by`;
    } else if (ball.deliveryType == "legBye") {
      run = `${ball?.totalRuns} lb`;
    }
    bgColor = "#A7FFB0";
    textColor = "#000";
  } else if (ball.totalRuns < 4) {
    run = ball.totalRuns;
    bgColor = "#fff";
    textColor = "#000";
  } else {
    run = ball.totalRuns;
    bgColor = "#FFDD63";
    textColor = "#000";
  }

  return { run, bgColor, breakLine, textColor, is_wd_run_wicket };
}
