import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
	const navigate = useNavigate();
	const token = sessionStorage.getItem("token");

	const handleLogout = () => {
		sessionStorage.removeItem("token");
		navigate("/login");
	};

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Auth App</span>
				</Link>

				<div className="ml-auto d-flex gap-2">

					{!token && (
						<>
							<Link className="btn btn-outline-primary" to="/login">
								Login
							</Link>

							<Link className="btn btn-primary" to="/signup">
								Signup
							</Link>
						</>
					)}

					{token && (
						<>
							<Link className="btn btn-success" to="/private">
								Private
							</Link>

							<button className="btn btn-danger" onClick={handleLogout}>
								Logout
							</button>
						</>
					)}

				</div>
			</div>
		</nav>
	);
};
