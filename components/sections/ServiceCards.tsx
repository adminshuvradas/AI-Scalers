import { services } from "@/util/services";

export default function ServiceCards() {
	return (
		<>
			{services.map((service) => (
				<div className="col-lg-4 col-md-6" key={service.slug}>
					<div className="p-2 rounded-4 shadow-1 bg-white position-relative z-1 hover-up mb-4">
						<div className="card-service bg-white p-6 border rounded-4 text-center">
							<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
								<div className="icon">
									<img src={service.icon} alt="" />
								</div>
							</div>
							<h5 className="my-3">{service.title}</h5>
							<p className="mb-6">{service.description}</p>
						</div>
					</div>
				</div>
			))}
		</>
	);
}
