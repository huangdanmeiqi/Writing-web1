const leftCanvas =
  document.getElementById("leftCanvas");

const rightCanvas =
  document.getElementById("rightCanvas");


const leftGreen =
  document.getElementById("leftGreen");

const rightGreen =
  document.getElementById("rightGreen");


/* 当前绿色比例 */

let leftProgress = 0;

let rightProgress = 100;


/* 每完成一笔，变化多少 */

const changePerStroke = 4;


/* 设置画布 */

function prepareCanvas(canvas) {

  const ratio =
    window.devicePixelRatio || 1;


  const rect =
    canvas.getBoundingClientRect();


  canvas.width =
    rect.width * ratio;


  canvas.height =
    rect.height * ratio;


  const context =
    canvas.getContext("2d");


  context.lineWidth = 1 * ratio;

  context.lineCap =
    "round";

  context.lineJoin =
    "round";

  context.strokeStyle =
    "rgba(40, 40, 40, 0.75)";


  return context;
}


/* 让画布可以书写 */

function activateWriting(
  canvas,
  side
) {

  let context =
    prepareCanvas(canvas);


  let writing = false;


  function position(event) {

    const box =
      canvas.getBoundingClientRect();


    return {

      x: (event.clientX - box.left) * (canvas.width / box.width),

      y: (event.clientY - box.top) * (canvas.height / box.height)

    };

  }


  canvas.addEventListener(
    "pointerdown",

    function(event) {

      writing = true;


      canvas.setPointerCapture(
        event.pointerId
      );


      const point =
        position(event);


      context.beginPath();


      context.moveTo(
        point.x,
        point.y
      );

    }

  );


  canvas.addEventListener(
    "pointermove",

    function(event) {

      if (!writing) {
        return;
      }


      const point =
        position(event);


      context.lineTo(
        point.x,
        point.y
      );


      context.stroke();

    }

  );


  function finishStroke() {

    if (!writing) {
      return;
    }


    writing = false;


    context.closePath();


   /* 左边 */

if (side === "left") {

  leftProgress += changePerStroke;

  if (leftProgress > 100) {

    leftProgress = 100;

  }

  leftGreen.style.height =
    leftProgress + "%";

}

    /* 右边 */

    if (side === "right") {

      rightProgress -=
        changePerStroke;


      if (
        rightProgress < 0
      ) {

        rightProgress = 0;

      }


      rightGreen.style.height =
        rightProgress + "%";

    }

  }


  canvas.addEventListener(
    "pointerup",
    finishStroke
  );


  canvas.addEventListener(
    "pointercancel",
    finishStroke
  );

  /* 窗口尺寸变化后同步画布，避免显示尺寸与绘图坐标脱节。 */
  window.addEventListener("resize", function() {
    const oldCanvas = document.createElement("canvas");
    oldCanvas.width = canvas.width;
    oldCanvas.height = canvas.height;
    oldCanvas.getContext("2d").drawImage(canvas, 0, 0);

    context = prepareCanvas(canvas);
    context.drawImage(
      oldCanvas,
      0,
      0,
      oldCanvas.width,
      oldCanvas.height,
      0,
      0,
      canvas.width,
      canvas.height
    );
  });

}


/* 启动左右书写 */

activateWriting(
  leftCanvas,
  "left"
);


activateWriting(
  rightCanvas,
  "right"
);
