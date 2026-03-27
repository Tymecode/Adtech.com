function updateMetrics() {

    document.getElementById("impressions").innerText =
        Math.floor(Math.random() * 900000)

    document.getElementById("reach").innerText =
        Math.floor(Math.random() * 400000)

    document.getElementById("routes").innerText =
        Math.floor(Math.random() * 120)

}

setInterval(updateMetrics, 2000)