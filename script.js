// Set current date in header
const dateEl = document.getElementById("date");
const now = new Date();
dateEl.textContent = now.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});

// Monthly Revenue Bar Chart
const revenueCtx = document.getElementById("revenueChart").getContext("2d");
new Chart(revenueCtx, {
  type: "bar",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [{
      label: "Revenue ($)",
      data: [18500, 21000, 19800, 24500, 22000, 26800, 29000, 27500, 31000, 28000, 35000, 38500],
      backgroundColor: "rgba(96, 165, 250, 0.7)",
      borderColor: "#60a5fa",
      borderWidth: 2,
      borderRadius: 6
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "rgba(255, 255, 255, 0.6)"
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "rgba(255, 255, 255, 0.5)" },
        grid: { color: "rgba(255, 255, 255, 0.05)" }
      },
      y: {
        ticks: {
          color: "rgba(255, 255, 255, 0.5)",
          callback: function(value) {
            return "$" + value.toLocaleString();
          }
        },
        grid: { color: "rgba(255, 255, 255, 0.05)" }
      }
    }
  }
});

// Product Category Doughnut Chart
const categoryCtx = document.getElementById("categoryChart").getContext("2d");
new Chart(categoryCtx, {
  type: "doughnut",
  data: {
    labels: ["Laptops", "Accessories", "Wearables", "Monitors", "Software"],
    datasets: [{
      data: [35, 25, 20, 12, 8],
      backgroundColor: [
        "rgba(96, 165, 250, 0.8)",
        "rgba(167, 139, 250, 0.8)",
        "rgba(52, 211, 153, 0.8)",
        "rgba(251, 191, 36, 0.8)",
        "rgba(248, 113, 113, 0.8)"
      ],
      borderColor: "#1a1d27",
      borderWidth: 3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "rgba(255, 255, 255, 0.6)",
          padding: 16,
          font: { size: 12 }
        }
      }
    }
  }
});
