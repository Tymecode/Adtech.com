const svg=d3.select("#exposureChart")
.attr("width",600)
.attr("height",300)

const data=[20,40,35,60,80,120,150]

svg.selectAll("rect")
.data(data)
.enter()
.append("rect")

.attr("x",(d,i)=>i*80)
.attr("y",d=>300-d*2)
.attr("width",50)
.attr("height",d=>d*2)
.attr("fill","#d4af37")