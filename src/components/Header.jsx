import "./Header.css";

function Header(){
    return(
        <header className="top-header">
            <div className="header-search">
                <input type="text"
                    placeholder="Search anything..."
                />
            </div>

            <div className="header-actions">
                <button className="notification-btn">
                    ♧
                </button>

                <div className="user-info">
                    <div className="user-avatar">D</div>

                    <div>
                        <h4>Devika</h4>
                        <p>Career Explore</p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;