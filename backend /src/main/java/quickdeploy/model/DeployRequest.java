package quickdeploy.model;

public class DeployRequest {
    private String serviceName;
    private String version;
    public String getServiceName() { return serviceName; }
    public void setServiceName(String serviceName) { this.serviceName = serviceName; }
    public String getVersion() { return version; }
    public void setVersion(String version) { this.version = version; }
}
