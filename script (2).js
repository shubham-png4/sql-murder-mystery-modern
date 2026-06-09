let db;

// Initialize the SQLite WebAssembly database configurations 
async function initDatabase() {
    const SQL = await initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });
    
    db = new SQL.Database();

    // 1. Create Core Application Database Structure
    db.run(`
        CREATE TABLE security_logs (id INTEGER, staff_name TEXT, timestamp TEXT, event_description TEXT);
        CREATE TABLE witness_statements (witness_id INTEGER, name TEXT, transcript TEXT);
        CREATE TABLE employees (emp_id TEXT, name TEXT, role TEXT, access_level INTEGER, car_model TEXT);
    `);

    // 2. Populate Datasets
    db.run(`
        INSERT INTO security_logs VALUES 
        (1, 'Officer Marcus', '22:15', 'Interviewed two witnesses at scene: Alex Rivera and Sarah Chen.'),
        (2, 'Officer Marcus', '23:30', 'Suspicious activity logged near structural parking vector B.'),
        (3, 'Guard Jenkins', '01:00', 'Routine check clear.');

        INSERT INTO witness_statements VALUES 
        (101, 'Alex Rivera', 'I saw someone running out of the server closet around 21:45. They dropped an access card badge. I couldn\\'t see their face, but I clearly remember they were driving a Cyan CyberTruck.'),
        (102, 'Sarah Chen', 'The person fleeing definitely had a security clearance Access Level of 4 or higher.');

        INSERT INTO employees VALUES 
        ('E9482', 'Elena Rostova', 'Database Admin', 3, 'Matte Black Sedan'),
        ('E4029', 'Victor Vance', 'DevOps Specialist', 5, 'Cyan CyberTruck'),
        ('E1102', 'Kaito Tanaka', 'Junior Frontend Dev', 1, 'Red Hatchback'),
        ('E8831', 'Sarah Chen', 'Systems Analyst', 4, 'Silver SUV');
    `);
    
    console.log("Crime Scene Database initialized successfully.");
}

// Runtime Execution Query Parser Engine 
window.executeQuery = function() {
    const query = document.getElementById('sql-editor').value;
    const wrapper = document.getElementById('output-table-wrapper');
    
    try {
        const res = db.exec(query);
        if (res.length === 0) {
            wrapper.innerHTML = `<p class="placeholder-text">Query executed cleanly. zero output rows returned.</p>`;
            return;
        }

        // Parse structures and map them directly into a data grid table UI element
        const columns = res[0].columns;
        const values = res[0].values;

        let tableHtml = '<table><thead><tr>';
        columns.forEach(col => tableHtml += `<th>${col}</th>`);
        tableHtml += '</tr></thead><tbody>';

        values.forEach(row => {
            tableHtml += '<tr>';
            row.forEach(val => tableHtml += `<td>${val}</td>`);
            tableHtml += '</tr>';
        });
        tableHtml += '</tbody></table>';

        wrapper.innerHTML = tableHtml;
    } catch (err) {
        wrapper.innerHTML = `<div style="color: #ef4444; font-family: monospace; padding: 0.5rem;">⚠️ SQL Error: ${err.message}</div>`;
    }
}

// Solution Validation Engine Logic Mapping
window.verifySuspect = function() {
    const inputName = document.getElementById('suspect-input').value.trim().toLowerCase();
    const feedback = document.getElementById('game-feedback');

    if (inputName === "victor vance") {
        feedback.innerHTML = `<span class="success">🎉 CASE SOLVED! Victor Vance matched both witness parameters (Level 5 access and drove a Cyan CyberTruck). You protected the mainframe!</span>`;
    } else if (inputName === "") {
        feedback.innerHTML = `<span class="error">Please enter a valid target suspect name.</span>`;
    } else {
        feedback.innerHTML = `<span class="error">❌ Incorrect Suspect. "${inputName}" does not match the parameters discovered within the security data profiles. Keep querying!</span>`;
    }
}

// Trigger initial load on page boot
initDatabase();