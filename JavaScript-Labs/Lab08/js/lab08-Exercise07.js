var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

document.write("<table border=1>");
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
    var day;
    if (daysOfWeek[i].length < 4)
        day = daysOfWeek[i];
    else
        day = "<em>" + daysOfWeek[i] + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// Vòng lặp in các ngày từ 1 đến 30 (giả sử ngày 1 là Chủ Nhật)
document.write("<tr>");
for (var d = 1; d <= 30; d++) {
    document.write("<td>" + d + "</td>");
    if (d % 7 == 0) {
        document.write("</tr><tr>");
    }
}
document.write("</tr>");
document.write("</table>");

