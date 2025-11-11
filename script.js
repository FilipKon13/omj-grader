/* SCRIPT START */
window.addEventListener('load', function() {

    console.log("Grading Automation");

    function forceFocusGrade() {
        var g = document.getElementById('crspd_note');
        if(g) {
            g.focus();
            g.style.border = "3px solid #FFCB00";
        }
    }

    function saveAndJump() {
        // 1. Click Save
        var btn = document.querySelector('.submit_crspd_form');
        if (btn) {
            btn.click();
            btn.style.backgroundColor = "#FFCB00"; // Visuals
        }
        // 2. Jump to Search
        var search = document.getElementById('query');
        if (search) {
            setTimeout(function() {
                search.focus();
                search.select();
                search.style.border = "3px solid #FFCB00";
            }, 50);
        }
    }

    // Templates
    document.addEventListener('input', function(e) {
        // Only listen to typing inside the GRADE box
        if (e.target && e.target.id === 'crspd_note') {

            var val = e.target.value;
            var review = document.getElementById('crspd_review');

            // > TEMPLATE CONFIGURATION <
            if (val === "0") {
                review.value = "0b"; // Set comment
                saveAndJump();       // Submit immediately
            }
            else if (val === "3") {
                review.value = "3r"; // Set comment
                saveAndJump();       // Submit immediately
            }
        }
    });

    document.addEventListener('keydown', function(e) {

        // Grade -> Tab -> Comment
        if (e.target && e.target.id === 'crspd_note') {
             if (e.key === 'Tab' && !e.shiftKey) {
                e.preventDefault();
                var review = document.getElementById('crspd_review');
                if(review) review.focus();
                // Anti-autosave glitch fix
                setTimeout(function() {
                    var freshReview = document.getElementById('crspd_review');
                    if(freshReview) {
                        freshReview.focus();
                        freshReview.style.border = "3px solid #FFCB00";
                    }
                }, 150);
            }
        }

        // Comment -> Tab -> Save & Jump
        if (e.target && e.target.id === 'crspd_review') {
             if (e.key === 'Tab' && !e.shiftKey) {
                e.preventDefault();
                saveAndJump();
            }
        }
    });

    forceFocusGrade();
    setTimeout(forceFocusGrade, 200);
    setTimeout(forceFocusGrade, 500);
});
/* SCRIPT END */
