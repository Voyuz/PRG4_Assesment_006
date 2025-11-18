import React from "react";

function FooterComponent() {
    return (
        <footer className="bg-light text-center text-lg-start mt-auto">
            <div className="container p-4">
                <div className="text-center">
                    <h6 className="text-uppercase fw-bold mb-4">
                        Parkir Alvaro
                    </h6>
                    <p>
                        © {new Date().getFullYear()} Parkir Alvaro . All
                        rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default FooterComponent;
